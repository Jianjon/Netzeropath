import { ProjectContext, AgentOutputArtifact } from '../adk/types/ProjectContext';
import { GovernanceAgent } from '../adk/agents/GovernanceAgent';
import { ConsultantAgent } from '../adk/agents/ConsultantAgent';
import { RiskAssetMappingAgent } from '../adk/agents/RiskAssetMappingAgent';
import { ScenarioAgent } from '../adk/agents/ScenarioAgent';
import { MetricsAgent } from '../adk/agents/MetricsAgent';
import { RiskManagementAgent } from '../adk/agents/RiskManagementAgent';
import { ReportRefinerAgent } from '../adk/agents/ReportRefinerAgent';
import { MemoryManagerAgent } from '../adk/agents/MemoryManagerAgent';
import { ProfileManager } from '../adk/agents/ProfileManager';
import { AgentMessage } from '../adk/core/types';
import { createRAGService, RAGService } from './RAGService';

/**
 * TCFD Orchestrator
 * Coordinates all 7 TCFD agents and manages data flow between them
 */
export class TCFDOrchestrator {
    private governanceAgent: GovernanceAgent;
    private consultantAgent: ConsultantAgent;
    private riskAssetMappingAgent: RiskAssetMappingAgent;
    private scenarioAgent: ScenarioAgent;
    private metricsAgent: MetricsAgent;
    private riskManagementAgent: RiskManagementAgent;
    private reportRefinerAgent: ReportRefinerAgent;
    private memoryManager: MemoryManagerAgent;
    private profileManager: ProfileManager;
    private ragService: RAGService;

    // In-memory storage (replace with Firestore in production)
    private projects: Map<string, ProjectContext> = new Map();
    private agentOutputs: Map<string, Map<string, AgentOutputArtifact>> = new Map();

    constructor() {
        // Initialize all agents
        this.governanceAgent = new GovernanceAgent();
        this.consultantAgent = new ConsultantAgent();
        this.riskAssetMappingAgent = new RiskAssetMappingAgent();
        this.scenarioAgent = new ScenarioAgent();
        this.metricsAgent = new MetricsAgent();
        this.riskManagementAgent = new RiskManagementAgent();
        this.reportRefinerAgent = new ReportRefinerAgent();
        this.memoryManager = new MemoryManagerAgent();
        this.profileManager = new ProfileManager();

        // Initialize RAG Service
        const apiKey = process.env.GOOGLE_API_KEY || '';
        this.ragService = createRAGService(apiKey);
    }

    /**
     * Create a new project
     */
    async createProject(data: Partial<ProjectContext>): Promise<ProjectContext> {
        const projectId = `proj_${Date.now()}`;

        const project: ProjectContext = {
            projectId,
            companyProfile: data.companyProfile || {
                name: '',
                industry: '',
                region: '',
                revenueScale: '',
            },
            orgStructure: data.orgStructure || {
                highestGovernanceBody: '',
                climateCommittee: '',
                responsibleOfficer: '',
                existingPolicies: [],
            },
            assetList: data.assetList || [],
            ghgInventory: data.ghgInventory || {
                baseYear: '',
                scope1: 0,
                scope2: 0,
            },
            riskManagement: data.riskManagement || {
                riskScale: '1-5',
                existingCategories: [],
            },
            userExpertise: data.userExpertise || 'Intermediate',
        };

        // Integration: If company profile is empty, try to fetch from ProfileManager (Project Management System)
        if (!data.companyProfile || !data.companyProfile.name) {
            try {
                // In a real system, we might pass a userId or tenantId here
                const profileMsg = await this.profileManager.onMessage({
                    id: `msg_${Date.now()}`,
                    from: 'Orchestrator',
                    to: 'ProfileManager',
                    type: 'QUERY',
                    content: { key: 'ProjectContext' },
                    timestamp: Date.now()
                });

                if (profileMsg && profileMsg.content && profileMsg.content.value) {
                    const pmContext = profileMsg.content.value as ProjectContext;
                    // Merge ProfileManager data into our new project
                    project.companyProfile = { ...pmContext.companyProfile };
                    project.orgStructure = { ...pmContext.orgStructure };
                    project.assetList = [...pmContext.assetList];
                    project.ghgInventory = { ...pmContext.ghgInventory };
                    project.riskManagement = { ...pmContext.riskManagement };

                    console.log(`[Orchestrator] Imported data from ProfileManager for project ${projectId}`);
                }
            } catch (err) {
                console.warn('[Orchestrator] Failed to import from ProfileManager:', err);
            }
        }

        this.projects.set(projectId, project);
        this.agentOutputs.set(projectId, new Map());

        // Store in MemoryManager
        await this.storeInMemory(projectId, 'ProjectContext', project);

        return project;
    }

    /**
     * Get project by ID
     */
    async getProject(projectId: string): Promise<ProjectContext | null> {
        return this.projects.get(projectId) || null;
    }

    /**
     * Update project
     */
    async updateProject(projectId: string, updates: Partial<ProjectContext>): Promise<ProjectContext> {
        const existing = this.projects.get(projectId);
        if (!existing) {
            throw new Error('Project not found');
        }

        const updated = { ...existing, ...updates };
        this.projects.set(projectId, updated);
        await this.storeInMemory(projectId, 'ProjectContext', updated);

        return updated;
    }

    /**
     * Run Governance Agent
     */
    async runGovernanceAgent(projectId: string): Promise<AgentOutputArtifact> {
        const project = await this.getProject(projectId);
        if (!project) throw new Error('Project not found');

        // Create message with ProjectContext included
        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'GovernanceAgent',
            type: 'ACTION',
            content: {
                task: 'Draft Governance Chapter',
                projectContext: project  // Provide data directly
            },
            timestamp: Date.now(),
        };

        // Run agent and get output from response
        const result = await this.governanceAgent.onMessage(message);

        // Extract output from response message
        if (result && result.content && result.content.agent_role) {
            const output = result.content as AgentOutputArtifact;
            this.storeAgentOutput(projectId, 'GovernanceOutput', output);
            return output;
        }

        throw new Error('Failed to generate governance output');
    }

    /**
     * Run Consultant Agent (Risk Library)
     */
    async runConsultantAgent(projectId: string): Promise<AgentOutputArtifact> {
        const project = await this.getProject(projectId);
        if (!project) throw new Error('Project not found');

        await this.storeInMemory(projectId, 'ProjectContext', project);

        // [RAG] Retrieve Governance Context
        const governanceDocId = `generated_${projectId}_GovernanceOutput`;
        const governanceContext = await this.ragService.retrieveDocument(governanceDocId);

        if (governanceContext) {
            console.log(`[Orchestrator] Retrieved Governance Context for Project ${projectId}`);
        } else {
            console.log(`[Orchestrator] No Governance Context found for Project ${projectId}`);
        }

        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'ConsultantAgent',
            type: 'ACTION',
            content: {
                task: 'Identify Climate Risks',
                projectContext: project,
                retrievedContext: governanceContext // Inject Context
            },
            timestamp: Date.now(),
        };

        const result = await this.consultantAgent.onMessage(message);

        if (result && result.content) {
            const output = result.content as AgentOutputArtifact;
            this.storeAgentOutput(projectId, 'RiskLibrary', output);
            return output;
        }

        throw new Error('Failed to generate risk library');
    }

    /**
     * Run Risk Asset Mapping Agent (Materiality)
     */
    async runRiskAssetMappingAgent(projectId: string): Promise<AgentOutputArtifact> {
        const project = await this.getProject(projectId);
        if (!project) throw new Error('Project not found');

        await this.storeInMemory(projectId, 'ProjectContext', project);

        // Get upstream data
        const riskLibrary = this.agentOutputs.get(projectId)?.get('RiskLibrary');
        if (!riskLibrary) throw new Error('Risk Library not found. Run Consultant Agent first.');

        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'RiskAssetMappingAgent',
            type: 'ACTION',
            content: {
                task: 'Map Risks to Assets',
                projectContext: project,
                riskLibrary: riskLibrary
            },
            timestamp: Date.now(),
        };

        const result = await this.riskAssetMappingAgent.onMessage(message);

        if (result && result.content) {
            const output = result.content as AgentOutputArtifact;
            this.storeAgentOutput(projectId, 'MaterialityAssessment', output);
            return output;
        }

        throw new Error('Failed to assess materiality');
    }

    /**
     * Run Scenario Agent
     */
    async runScenarioAgent(projectId: string): Promise<AgentOutputArtifact> {
        const project = await this.getProject(projectId);
        if (!project) throw new Error('Project not found');

        await this.storeInMemory(projectId, 'ProjectContext', project);

        // Get upstream data
        const materiality = this.agentOutputs.get(projectId)?.get('MaterialityAssessment');
        if (!materiality) throw new Error('Materiality Assessment not found. Run Risk Asset Mapping Agent first.');

        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'ScenarioAgent',
            type: 'ACTION',
            content: {
                task: 'Run Climate Scenarios',
                projectContext: project,
                materialityAssessment: materiality
            },
            timestamp: Date.now(),
        };

        const result = await this.scenarioAgent.onMessage(message);

        if (result && result.content) {
            const output = result.content as AgentOutputArtifact;
            this.storeAgentOutput(projectId, 'ScenarioResults', output);
            return output;
        }

        throw new Error('Failed to run scenario analysis');
    }

    /**
     * Run Metrics Agent
     */
    async runMetricsAgent(projectId: string): Promise<AgentOutputArtifact> {
        const project = await this.getProject(projectId);
        if (!project) throw new Error('Project not found');

        await this.storeInMemory(projectId, 'ProjectContext', project);

        // Get upstream data
        const scenarios = this.agentOutputs.get(projectId)?.get('ScenarioResults');
        if (!scenarios) throw new Error('Scenario Results not found. Run Scenario Agent first.');

        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'MetricsAgent',
            type: 'ACTION',
            content: {
                task: 'Define Metrics and Targets',
                projectContext: project,
                scenarioResults: scenarios
            },
            timestamp: Date.now(),
        };

        const result = await this.metricsAgent.onMessage(message);

        if (result && result.content) {
            const output = result.content as AgentOutputArtifact;
            this.storeAgentOutput(projectId, 'StrategiesAndKPIs', output);
            return output;
        }

        throw new Error('Failed to generate metrics');
    }

    /**
     * Run Risk Management Agent
     */
    async runRiskManagementAgent(projectId: string): Promise<AgentOutputArtifact> {
        const project = await this.getProject(projectId);
        if (!project) throw new Error('Project not found');

        await this.storeInMemory(projectId, 'ProjectContext', project);

        // Get upstream data
        const strategies = this.agentOutputs.get(projectId)?.get('StrategiesAndKPIs');
        if (!strategies) throw new Error('Strategies and KPIs not found. Run Metrics Agent first.');

        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'RiskManagementAgent',
            type: 'ACTION',
            content: {
                task: 'Design Risk Management Plan',
                projectContext: project,
                strategiesAndKPIs: strategies
            },
            timestamp: Date.now(),
        };

        const result = await this.riskManagementAgent.onMessage(message);

        if (result && result.content) {
            const output = result.content as AgentOutputArtifact;
            this.storeAgentOutput(projectId, 'RiskManagementProcess', output);
            return output;
        }

        throw new Error('Failed to define risk process');
    }

    /**
     * Run Report Refiner Agent
     */
    async runReportRefinerAgent(projectId: string): Promise<AgentOutputArtifact> {
        const project = await this.getProject(projectId);
        if (!project) throw new Error('Project not found');

        await this.storeInMemory(projectId, 'ProjectContext', project);

        // Get ALL upstream data
        const outputs = this.agentOutputs.get(projectId);
        if (!outputs) throw new Error('No outputs found');

        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'ReportRefinerAgent',
            type: 'ACTION',
            content: {
                task: 'Refine TCFD Report',
                projectContext: project,
                upstreamArtifacts: {
                    governance: outputs.get('GovernanceOutput'),
                    riskLibrary: outputs.get('RiskLibrary'),
                    materiality: outputs.get('MaterialityAssessment'),
                    scenarios: outputs.get('ScenarioResults'),
                    metrics: outputs.get('StrategiesAndKPIs'),
                    riskProcess: outputs.get('RiskManagementProcess')
                }
            },
            timestamp: Date.now(),
        };

        const result = await this.reportRefinerAgent.onMessage(message);

        if (result && result.content) {
            const output = result.content as AgentOutputArtifact;
            this.storeAgentOutput(projectId, 'FinalTCFDReport', output);
            return output;
        }

        throw new Error('Failed to generate report');
    }

    /**
     * Get specific agent output
     */
    async getAgentOutput(projectId: string, outputKey: string): Promise<AgentOutputArtifact | null> {
        const outputs = this.agentOutputs.get(projectId);
        return outputs?.get(outputKey) || null;
    }

    /**
     * Get all outputs for a project
     */
    async getAllOutputs(projectId: string): Promise<Record<string, AgentOutputArtifact | null>> {
        const outputs = this.agentOutputs.get(projectId) || new Map();

        return {
            governance: outputs.get('GovernanceOutput') || null,
            riskLibrary: outputs.get('RiskLibrary') || null,
            materiality: outputs.get('MaterialityAssessment') || null,
            scenarios: outputs.get('ScenarioResults') || null,
            metrics: outputs.get('StrategiesAndKPIs') || null,
            riskProcess: outputs.get('RiskManagementProcess') || null,
            report: outputs.get('FinalTCFDReport') || null,
        };
    }

    // Helper methods
    private storeAgentOutput(projectId: string, key: string, output: AgentOutputArtifact) {
        if (!this.agentOutputs.has(projectId)) {
            this.agentOutputs.set(projectId, new Map());
        }
        this.agentOutputs.get(projectId)!.set(key, output);

        // Sync to MemoryManager so other agents can retrieve it
        this.storeInMemory(projectId, key, output).catch(err =>
            console.error(`[Orchestrator] Failed to sync ${key} to MemoryManager:`, err)
        );
    }

    private async storeInMemory(projectId: string, key: string, value: any): Promise<void> {
        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'MemoryManagerAgent',
            type: 'ACTION',
            content: { action: 'STORE', key, value, projectId },
            timestamp: Date.now(),
        };

        await this.memoryManager.onMessage(message);
    }

    private async getFromMemory(projectId: string, key: string): Promise<any> {
        const message: AgentMessage = {
            id: `msg_${Date.now()}`,
            from: 'Orchestrator',
            to: 'MemoryManagerAgent',
            type: 'QUERY',
            content: { action: 'RETRIEVE', key, projectId },
            timestamp: Date.now(),
        };

        const result = await this.memoryManager.onMessage(message);
        return result?.content?.value || null;
    }
}

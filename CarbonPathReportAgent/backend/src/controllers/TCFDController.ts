import { Request, Response } from 'express';
import { TCFDOrchestrator } from '../services/TCFDOrchestrator';
import { ProjectContext } from '../adk/types/ProjectContext';
import { chatService } from '../services/ChatService';
import { contentIndexer } from '../services/ContentIndexer';

export class TCFDController {
    private orchestrator: TCFDOrchestrator;

    constructor() {
        this.orchestrator = new TCFDOrchestrator();
    }

    // Project CRUD
    createProject = async (req: Request, res: Response) => {
        try {
            const projectData: Partial<ProjectContext> = req.body;
            const project = await this.orchestrator.createProject(projectData);
            res.status(201).json(project);
        } catch (error: any) {
            console.error('Create project error:', error);
            res.status(500).json({ message: error.message || 'Failed to create project' });
        }
    };

    getProject = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const project = await this.orchestrator.getProject(projectId);

            if (!project) {
                return res.status(404).json({ message: 'Project not found' });
            }

            res.json(project);
        } catch (error: any) {
            console.error('Get project error:', error);
            res.status(500).json({ message: error.message || 'Failed to get project' });
        }
    };

    updateProject = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const updates: Partial<ProjectContext> = req.body;
            const project = await this.orchestrator.updateProject(projectId, updates);
            res.json(project);
        } catch (error: any) {
            console.error('Update project error:', error);
            res.status(500).json({ message: error.message || 'Failed to update project' });
        }
    };

    // Governance Agent
    generateGovernance = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.runGovernanceAgent(projectId);

            // Index generated content
            contentIndexer.indexGovernance(projectId, result).catch(err =>
                console.error('Failed to index governance:', err)
            );

            res.json(result);
        } catch (error: any) {
            console.error('Generate governance error:', error);
            res.status(500).json({ message: error.message || 'Failed to generate governance' });
        }
    };

    getGovernance = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.getAgentOutput(projectId, 'GovernanceOutput');

            if (!result) {
                return res.status(404).json({ message: 'Governance output not found' });
            }

            res.json(result);
        } catch (error: any) {
            console.error('Get governance error:', error);
            res.status(500).json({ message: error.message || 'Failed to get governance' });
        }
    };

    // Consultant Agent (Risk Library)
    generateRiskLibrary = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.runConsultantAgent(projectId);

            // Index generated content
            contentIndexer.indexRiskLibrary(projectId, result).catch(err =>
                console.error('Failed to index risk library:', err)
            );

            res.json(result);
        } catch (error: any) {
            console.error('Generate risk library error:', error);
            res.status(500).json({ message: error.message || 'Failed to generate risk library' });
        }
    };

    getRiskLibrary = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.getAgentOutput(projectId, 'RiskLibrary');

            if (!result) {
                return res.status(404).json({ message: 'Risk library not found' });
            }

            res.json(result);
        } catch (error: any) {
            console.error('Get risk library error:', error);
            res.status(500).json({ message: error.message || 'Failed to get risk library' });
        }
    };

    // Risk Asset Mapping Agent (Materiality)
    assessMateriality = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.runRiskAssetMappingAgent(projectId);
            res.json(result);
        } catch (error: any) {
            console.error('Assess materiality error:', error);
            res.status(500).json({ message: error.message || 'Failed to assess materiality' });
        }
    };

    getMateriality = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.getAgentOutput(projectId, 'MaterialityAssessment');

            if (!result) {
                return res.status(404).json({ message: 'Materiality assessment not found' });
            }

            res.json(result);
        } catch (error: any) {
            console.error('Get materiality error:', error);
            res.status(500).json({ message: error.message || 'Failed to get materiality' });
        }
    };

    // Scenario Agent
    runScenarios = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.runScenarioAgent(projectId);
            res.json(result);
        } catch (error: any) {
            console.error('Run scenarios error:', error);
            res.status(500).json({ message: error.message || 'Failed to run scenarios' });
        }
    };

    getScenarios = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.getAgentOutput(projectId, 'ScenarioResults');

            if (!result) {
                return res.status(404).json({ message: 'Scenario results not found' });
            }

            res.json(result);
        } catch (error: any) {
            console.error('Get scenarios error:', error);
            res.status(500).json({ message: error.message || 'Failed to get scenarios' });
        }
    };

    // Metrics Agent
    generateMetrics = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.runMetricsAgent(projectId);
            res.json(result);
        } catch (error: any) {
            console.error('Generate metrics error:', error);
            res.status(500).json({ message: error.message || 'Failed to generate metrics' });
        }
    };

    getMetrics = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.getAgentOutput(projectId, 'StrategiesAndKPIs');

            if (!result) {
                return res.status(404).json({ message: 'Metrics output not found' });
            }

            res.json(result);
        } catch (error: any) {
            console.error('Get metrics error:', error);
            res.status(500).json({ message: error.message || 'Failed to get metrics' });
        }
    };

    // Risk Management Agent
    defineRiskProcess = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.runRiskManagementAgent(projectId);
            res.json(result);
        } catch (error: any) {
            console.error('Define risk process error:', error);
            res.status(500).json({ message: error.message || 'Failed to define risk process' });
        }
    };

    getRiskProcess = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.getAgentOutput(projectId, 'RiskManagementProcess');

            if (!result) {
                return res.status(404).json({ message: 'Risk process not found' });
            }

            res.json(result);
        } catch (error: any) {
            console.error('Get risk process error:', error);
            res.status(500).json({ message: error.message || 'Failed to get risk process' });
        }
    };

    // Report Refiner Agent
    generateReport = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.runReportRefinerAgent(projectId);
            res.json(result);
        } catch (error: any) {
            console.error('Generate report error:', error);
            res.status(500).json({ message: error.message || 'Failed to generate report' });
        }
    };

    getReport = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const result = await this.orchestrator.getAgentOutput(projectId, 'FinalTCFDReport');

            if (!result) {
                return res.status(404).json({ message: 'Report not found' });
            }

            res.json(result);
        } catch (error: any) {
            console.error('Get report error:', error);
            res.status(500).json({ message: error.message || 'Failed to get report' });
        }
    };

    // Get all outputs
    getAllOutputs = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const outputs = await this.orchestrator.getAllOutputs(projectId);
            res.json(outputs);
        } catch (error: any) {
            console.error('Get all outputs error:', error);
            res.status(500).json({ message: error.message || 'Failed to get outputs' });
        }
    };

    // Chat History
    getChatHistory = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const history = await chatService.getHistory(projectId);
            res.json(history);
        } catch (error: any) {
            console.error('Get chat history error:', error);
            res.status(500).json({ message: error.message || 'Failed to get chat history' });
        }
    };

    saveChatMessage = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const message = req.body;
            await chatService.saveMessage(projectId, message);
            res.status(201).json({ status: 'saved' });
        } catch (error: any) {
            console.error('Save chat message error:', error);
            res.status(500).json({ message: error.message || 'Failed to save chat message' });
        }
    };
}

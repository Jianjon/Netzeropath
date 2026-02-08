import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { TCFD_ROLE_CARDS } from '../prompts/TCFD_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../types/ProjectContext';

export class ReportRefinerAgent extends BaseAgent {
    private localMemory: Map<string, any> = new Map();
    private requiredKeys = [
        'ProjectContext',
        'GovernanceOutput',
        'RiskLibrary',
        'MaterialityAssessment',
        'ScenarioResults',
        'StrategiesAndKPIs',
        'RiskManagementProcess'
    ];

    constructor() {
        super(
            'ReportRefinerAgent',
            'Editor-in-Chief',
            'Integrates all steps into a compliant TCFD report and performs AI optimization.',
            TCFD_ROLE_CARDS.ReportRefinerAgent
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // 1. Handle START_TASK
        if (message.type === 'ACTION' && message.content.task === 'Refine TCFD Report') {
            this.log('Starting Final Report Generation...');
            const projectContext = message.content.projectContext as ProjectContext;
            const upstreamArtifacts = message.content.upstreamArtifacts;

            if (!projectContext || !upstreamArtifacts) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context or Upstream Artifacts.' }, message);
            }

            this.log('All data collected. Generating Final TCFD Report...');

            // Construct Agent Input Context with ALL upstream intelligence
            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'tcfd_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    governance: (upstreamArtifacts.governance as AgentOutputArtifact).insight_payload,
                    risk_library: (upstreamArtifacts.riskLibrary as AgentOutputArtifact).insight_payload,
                    materiality: (upstreamArtifacts.materiality as AgentOutputArtifact).insight_payload,
                    scenarios: (upstreamArtifacts.scenarios as AgentOutputArtifact).insight_payload,
                    metrics: (upstreamArtifacts.metrics as AgentOutputArtifact).insight_payload,
                    risk_management: (upstreamArtifacts.riskProcess as AgentOutputArtifact).insight_payload
                },
                user_override: {}
            };

            // REAL LLM GENERATION
            try {
                const reportOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Generate the Final TCFD Report for ${projectContext.companyProfile.name}.
                        1. Synthesize inputs from ALL 4 Pillars (Governance, Strategy, Risk Management, Metrics).
                        2. Ensure "Logic Consistency" (e.g., Strategies must address High Priority Risks).
                        3. Structure the output as a "Final TCFD Report Draft" covering all 11 recommended disclosures.
                        4. Include a "Logic Check" section highlighting any gaps.
                        Output must be a valid JSON object matching the "Output" structure defined in your Role Card.`,
                    { inputContext }
                );

                this.log('LLM Generation Successful.');

                // Construct Standard Output Artifact
                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'ReportRefinerAgent',
                    status: 'complete',
                    insight_payload: reportOutput,
                    next_step_recommendation: 'Publish Report.',
                    ready_for: 'PUBLISH'
                };

                // Return Output Directly
                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to generate Final Report' }, message);
            }
        }
    }
}

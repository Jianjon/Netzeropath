import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { TCFD_ROLE_CARDS } from '../prompts/TCFD_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../types/ProjectContext';

export class RiskManagementAgent extends BaseAgent {
    private localMemory: Map<string, any> = new Map();

    constructor() {
        super(
            'RiskManagementAgent',
            'Risk Controller',
            'Defines the process for identifying, assessing, and managing climate risks and integrating them into ERM.',
            TCFD_ROLE_CARDS.RiskManagementAgent
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // 1. Handle START_TASK
        if (message.type === 'ACTION' && message.content.task === 'Design Risk Management Plan') {
            this.log('Starting Risk Management Process definition...');
            const projectContext = message.content.projectContext as ProjectContext;
            const strategiesArtifact = message.content.strategiesAndKPIs as AgentOutputArtifact;

            if (!projectContext || !strategiesArtifact) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context or Strategies.' }, message);
            }

            this.log(`Got Context and Strategies. Defining Risk Management Process...`);

            // Construct Agent Input Context
            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'tcfd_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    strategies_and_kpis: strategiesArtifact.insight_payload
                },
                user_override: {}
            };

            // REAL LLM GENERATION
            try {
                const riskProcessOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Define Risk Management Process for ${projectContext.companyProfile.name}.
                        1. Review "Existing ERM" in netzeropath_context (RiskManagementPolicy).
                        2. Define the "Risk Management Process Flow" (Identify -> Assess -> Prioritize -> Manage -> Monitor).
                        3. Explain "ERM Integration": How climate risk fits into the "Big Picture" (e.g., Enterprise Risk Register).
                        4. Define "Monitoring" mechanisms and reporting cadence.
                        Output must be a valid JSON object matching the "Output" structure defined in your Role Card.`,
                    { inputContext }
                );

                this.log('LLM Generation Successful.');

                // Construct Standard Output Artifact
                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'RiskManagementAgent',
                    status: 'complete',
                    insight_payload: riskProcessOutput,
                    next_step_recommendation: 'Compile Final TCFD Report.',
                    ready_for: 'ReportRefinerAgent'
                };

                // Return Output Directly
                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to define Risk Management Process' }, message);
            }
        }
    }
}

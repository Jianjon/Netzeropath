import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { TCFD_ROLE_CARDS } from '../prompts/TCFD_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../types/ProjectContext';

export class MetricsAgent extends BaseAgent {
    private localMemory: Map<string, any> = new Map();

    constructor() {
        super(
            'MetricsAgent',
            'Metrics & Targets',
            'Designs response strategies and suggests KPIs and Targets (SBTi aligned).',
            TCFD_ROLE_CARDS.MetricsAgent
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // 1. Handle START_TASK
        if (message.type === 'ACTION' && message.content.task === 'Define Metrics and Targets') {
            this.log('Starting Metrics & Targets definition...');
            const projectContext = message.content.projectContext as ProjectContext;
            const scenarioArtifact = message.content.scenarioResults as AgentOutputArtifact;

            if (!projectContext || !scenarioArtifact) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context or Scenario Results.' }, message);
            }

            this.log(`Got Context and Scenario Results. Defining Strategies...`);

            // Construct Agent Input Context
            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'tcfd_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    scenario_results: scenarioArtifact.insight_payload
                },
                user_override: {}
            };

            // REAL LLM GENERATION
            try {
                const metricsOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Design Response Strategies and Targets for ${projectContext.companyProfile.name}.
                        1. Review "Financial Impact" in upstream_intelligence.
                        2. Review "GHG Inventory" in netzeropath_context.
                        3. Design "Response Strategies" (Mitigation, Adaptation, Transfer, Accept) for High Priority Risks.
                        4. Suggest "KPIs" and "Targets" (Must include Scope 1 & 2 reduction targets aligned with SBTi).
                        5. Estimate "Resource Needs" (CapEx/OpEx).
                        Output must be a valid JSON object matching the "Output" structure defined in your Role Card.`,
                    { inputContext }
                );

                this.log('LLM Generation Successful.');

                // Construct Standard Output Artifact
                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'MetricsAgent',
                    status: 'complete',
                    insight_payload: metricsOutput,
                    next_step_recommendation: 'Integrate into Risk Management Process.',
                    ready_for: 'RiskManagementAgent'
                };

                // Return Output Directly
                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to define Metrics & Targets' }, message);
            }
        }
    }
}

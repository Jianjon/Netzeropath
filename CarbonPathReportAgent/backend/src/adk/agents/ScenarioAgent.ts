import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { TCFD_ROLE_CARDS } from '../prompts/TCFD_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../types/ProjectContext';

export class ScenarioAgent extends BaseAgent {
    private localMemory: Map<string, any> = new Map();

    constructor() {
        super(
            'ScenarioAgent',
            'Scenario Simulator',
            'Simulates operational and financial impacts under different climate scenarios (1.5°C vs >2.7°C).',
            TCFD_ROLE_CARDS.ScenarioAgent
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // 1. Handle START_TASK
        if (message.type === 'ACTION' && message.content.task === 'Run Climate Scenarios') {
            this.log('Starting Scenario Analysis...');
            const projectContext = message.content.projectContext as ProjectContext;
            const materialityArtifact = message.content.materialityAssessment as AgentOutputArtifact;

            if (!projectContext || !materialityArtifact) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context or Materiality Assessment.' }, message);
            }

            this.log(`Got Context and Materiality. Running Simulations...`);

            // Construct Agent Input Context
            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'tcfd_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    materiality_assessment: materialityArtifact.insight_payload
                },
                user_override: {}
            };

            // REAL LLM GENERATION
            try {
                const scenarioOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Simulate Financial Impacts for ${projectContext.companyProfile.name}.
                        1. Review "High Priority Risks" and "Asset Map" in upstream_intelligence.
                        2. Simulate impacts under TWO scenarios: "Orderly Transition (1.5°C)" and "Hot House World (>2.7°C)".
                        3. Analyze "Qualitative Financial Impact" on Revenue, Expenditures, Assets, and Capital.
                        4. Assess "Resilience" of current strategies.
                        Output must be a valid JSON object matching the "Output" structure defined in your Role Card.`,
                    { inputContext }
                );

                this.log('LLM Generation Successful.');

                // Construct Standard Output Artifact
                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'ScenarioAgent',
                    status: 'complete',
                    insight_payload: scenarioOutput,
                    next_step_recommendation: 'Develop Metrics and Targets based on these impacts.',
                    ready_for: 'MetricsAgent'
                };

                // Return Output Directly
                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to run Scenario Analysis' }, message);
            }
        }
    }
}

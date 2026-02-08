import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { TCFD_ROLE_CARDS } from '../prompts/TCFD_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../types/ProjectContext';

export class RiskAssetMappingAgent extends BaseAgent {
    private localMemory: Map<string, any> = new Map();

    constructor() {
        super(
            'RiskAssetMappingAgent',
            'Asset Mapper',
            'Executes Materiality Assessment and maps high risks to specific assets.',
            TCFD_ROLE_CARDS.RiskAssetMappingAgent
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // 1. Handle START_TASK
        if (message.type === 'ACTION' && message.content.task === 'Map Risks to Assets') {
            this.log('Starting Materiality Assessment...');
            const projectContext = message.content.projectContext as ProjectContext;
            const riskLibraryArtifact = message.content.riskLibrary as AgentOutputArtifact;

            if (!projectContext || !riskLibraryArtifact) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context or Risk Library.' }, message);
            }

            this.log(`Got Context and Risk Library. Mapping Risks to Assets...`);

            // Construct Agent Input Context
            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'tcfd_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    risk_library: riskLibraryArtifact.insight_payload
                },
                user_override: {} // In real flow, user scores would be here
            };

            // REAL LLM GENERATION
            try {
                const materialityOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Execute Materiality Assessment for ${projectContext.companyProfile.name}.
                        1. Review the "Risk Library" in upstream_intelligence.
                        2. Review the "Asset List" in netzeropath_context.
                        3. Generate a "Materiality Matrix" (Likelihood x Impact) for the risks.
                        4. Identify "High Priority Risks".
                        5. Map these High Priority Risks to specific Assets (e.g., "Flood Risk" -> "Tainan Factory").
                        Output must be a valid JSON object matching the "Output" structure defined in your Role Card.`,
                    { inputContext }
                );

                this.log('LLM Generation Successful.');

                // Construct Standard Output Artifact
                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'RiskAssetMappingAgent',
                    status: 'complete',
                    insight_payload: materialityOutput,
                    next_step_recommendation: 'Proceed to Scenario Analysis for High Priority Risks.',
                    ready_for: 'ScenarioAgent'
                };

                // Return Output Directly
                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to execute Materiality Assessment' }, message);
            }
        }
    }
}

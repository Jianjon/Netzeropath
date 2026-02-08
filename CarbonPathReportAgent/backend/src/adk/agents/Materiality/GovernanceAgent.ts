import { BaseAgent } from '../../core/BaseAgent';
import { AgentMessage } from '../../core/types';
import { MATERIALITY_ROLE_CARDS } from '../../prompts/Materiality_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../../types/ProjectContext';

export class GovernanceAgent extends BaseAgent {
    constructor() {
        super(
            MATERIALITY_ROLE_CARDS.GovernanceAgent.role,
            MATERIALITY_ROLE_CARDS.GovernanceAgent.name,
            MATERIALITY_ROLE_CARDS.GovernanceAgent.description,
            MATERIALITY_ROLE_CARDS.GovernanceAgent.systemPrompt
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        if (message.type === 'ACTION' && message.content.task === 'ReviewAndLock') {
            this.log('Starting Governance Review...');
            const projectContext = message.content.projectContext as ProjectContext;
            const doubleMaterialityMatrix = message.content.doubleMaterialityMatrix;

            if (!projectContext || !doubleMaterialityMatrix) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context or Matrix.' }, message);
            }

            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'materiality_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    double_materiality_matrix: doubleMaterialityMatrix
                },
                user_override: {}
            };

            try {
                const reviewOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Perform Governance Review for ${projectContext.companyProfile.name}.
                    1. Verify compliance with AA1000 and Double Materiality principles.
                    2. Summarize key risks and opportunities for the Board based on the top material topics.
                    3. Confirm the final list of "Locked Material Topics" for reporting.`,
                    { inputContext }
                );

                this.log('Governance Review Successful.');

                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'GovernanceAgent',
                    status: 'complete',
                    insight_payload: reviewOutput,
                    next_step_recommendation: 'Proceed to Final Reporting.',
                    ready_for: 'ReportRefinerAgent'
                };

                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to review and lock topics' }, message);
            }
        }
    }
}

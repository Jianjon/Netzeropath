import { BaseAgent } from '../../core/BaseAgent';
import { AgentMessage } from '../../core/types';
import { MATERIALITY_ROLE_CARDS } from '../../prompts/Materiality_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../../types/ProjectContext';

export class DoubleMaterialityAgent extends BaseAgent {
    constructor() {
        super(
            MATERIALITY_ROLE_CARDS.DoubleMaterialityAgent.role,
            MATERIALITY_ROLE_CARDS.DoubleMaterialityAgent.name,
            MATERIALITY_ROLE_CARDS.DoubleMaterialityAgent.description,
            MATERIALITY_ROLE_CARDS.DoubleMaterialityAgent.systemPrompt
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        if (message.type === 'ACTION' && message.content.task === 'AssessDoubleMateriality') {
            this.log('Starting Double Materiality Assessment...');
            const projectContext = message.content.projectContext as ProjectContext;
            const impactMatrix = message.content.impactMatrix;

            if (!projectContext || !impactMatrix) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context or Impact Matrix.' }, message);
            }

            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'materiality_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    impact_matrix: impactMatrix
                },
                user_override: {}
            };

            try {
                const matrixOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Perform Double Materiality Assessment for ${projectContext.companyProfile.name}.
                    1. Evaluate "Financial Materiality" (Outside-In) for each issue in the Impact Matrix.
                    2. Combine with the provided "Impact Materiality" (Inside-Out) scores.
                    3. Determine if each issue is "Material" based on the Double Materiality principle (Material if Impact OR Financial is high).
                    
                    Consider the company's financial baseline: ${JSON.stringify(projectContext.companyProfile.businessModel)}`,
                    { inputContext }
                );

                this.log('Double Materiality Assessment Successful.');

                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'DoubleMaterialityAgent',
                    status: 'complete',
                    insight_payload: matrixOutput,
                    next_step_recommendation: 'Proceed to Governance Review.',
                    ready_for: 'GovernanceAgent'
                };

                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to assess double materiality' }, message);
            }
        }
    }
}

import { BaseAgent } from '../../core/BaseAgent';
import { AgentMessage } from '../../core/types';
import { MATERIALITY_ROLE_CARDS } from '../../prompts/Materiality_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../../types/ProjectContext';

export class ImpactAnalyzerAgent extends BaseAgent {
    constructor() {
        super(
            MATERIALITY_ROLE_CARDS.ImpactAnalyzerAgent.role,
            MATERIALITY_ROLE_CARDS.ImpactAnalyzerAgent.name,
            MATERIALITY_ROLE_CARDS.ImpactAnalyzerAgent.description,
            MATERIALITY_ROLE_CARDS.ImpactAnalyzerAgent.systemPrompt
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        if (message.type === 'ACTION' && message.content.task === 'CalculateImpact') {
            this.log('Starting Impact Analysis...');
            const projectContext = message.content.projectContext as ProjectContext;
            const surveyResults = message.content.surveyResults;
            const stakeholderWeights = message.content.stakeholderWeights;

            if (!projectContext || !surveyResults || !stakeholderWeights) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context, Survey Results, or Weights.' }, message);
            }

            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'materiality_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    survey_results: surveyResults,
                    stakeholder_weights: stakeholderWeights
                },
                user_override: {}
            };

            try {
                // In a real scenario, this might be a pure calculation function, 
                // but we use the LLM to interpret qualitative feedback or normalize data if needed.
                // For now, we ask the LLM to perform the weighted scoring logic based on the provided data.
                const impactOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Calculate the Impact Materiality for ${projectContext.companyProfile.name}.
                    Using the provided "Survey Results" and "Stakeholder Weights", calculate the final Impact Score (0-5) for each issue.
                    
                    Formula: Stakeholder Score = Sum(Stakeholder Weight * Issue Score) / Total Weight
                    (Or use your best judgment to synthesize qualitative and quantitative data if provided).`,
                    { inputContext }
                );

                this.log('Impact Analysis Successful.');

                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'ImpactAnalyzerAgent',
                    status: 'complete',
                    insight_payload: impactOutput,
                    next_step_recommendation: 'Proceed to Double Materiality Integration.',
                    ready_for: 'DoubleMaterialityAgent'
                };

                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to calculate impact' }, message);
            }
        }
    }
}

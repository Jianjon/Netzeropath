import { BaseAgent } from '../../core/BaseAgent';
import { AgentMessage } from '../../core/types';
import { MATERIALITY_ROLE_CARDS } from '../../prompts/Materiality_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../../types/ProjectContext';

export class ReportRefinerAgent extends BaseAgent {
    constructor() {
        super(
            MATERIALITY_ROLE_CARDS.ReportRefinerAgent.role,
            MATERIALITY_ROLE_CARDS.ReportRefinerAgent.name,
            MATERIALITY_ROLE_CARDS.ReportRefinerAgent.description,
            MATERIALITY_ROLE_CARDS.ReportRefinerAgent.systemPrompt
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        if (message.type === 'ACTION' && message.content.task === 'GenerateReportData') {
            this.log('Starting Report Generation...');
            const projectContext = message.content.projectContext as ProjectContext;
            const lockedMaterialTopics = message.content.lockedMaterialTopics;
            const doubleMaterialityMatrix = message.content.doubleMaterialityMatrix;

            if (!projectContext || !lockedMaterialTopics || !doubleMaterialityMatrix) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Context, Locked Topics, or Matrix.' }, message);
            }

            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'materiality_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {
                    locked_material_topics: lockedMaterialTopics,
                    double_materiality_matrix: doubleMaterialityMatrix
                },
                user_override: {}
            };

            try {
                const reportDataOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Generate the "Unified ESG Data Model" for ${projectContext.companyProfile.name}.
                    1. Summarize the Materiality Assessment Methodology and Results.
                    2. For each Locked Material Topic, generate structured GRI 3-3 Management Approach data (Policy, Actions, Evaluation).
                    3. Suggest relevant Metrics and Targets for each topic.
                    
                    Ensure the output strictly follows the ESGReportData schema.`,
                    { inputContext }
                );

                this.log('Report Generation Successful.');

                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'ReportRefinerAgent',
                    status: 'complete',
                    insight_payload: reportDataOutput,
                    next_step_recommendation: 'Report Data Ready for Export/Rendering.',
                    ready_for: 'ReportingModule'
                };

                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to generate report data' }, message);
            }
        }
    }
}

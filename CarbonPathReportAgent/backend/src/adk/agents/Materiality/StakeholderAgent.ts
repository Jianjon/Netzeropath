import { BaseAgent } from '../../core/BaseAgent';
import { AgentMessage } from '../../core/types';
import { MATERIALITY_ROLE_CARDS } from '../../prompts/Materiality_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../../types/ProjectContext';

export class StakeholderAgent extends BaseAgent {
    constructor() {
        super(
            MATERIALITY_ROLE_CARDS.StakeholderAgent.role,
            MATERIALITY_ROLE_CARDS.StakeholderAgent.name,
            MATERIALITY_ROLE_CARDS.StakeholderAgent.description,
            MATERIALITY_ROLE_CARDS.StakeholderAgent.systemPrompt
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        if (message.type === 'ACTION') {
            const task = message.content.task;
            const projectContext = message.content.projectContext as ProjectContext;

            if (!projectContext) {
                return this.createMessage('USER', 'INFORM', { error: 'Missing Project Context.' }, message);
            }

            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'materiality_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {},
                user_override: {}
            };

            if (task === 'IdentifyStakeholders') {
                this.log('Starting Stakeholder Identification...');
                try {
                    const identificationOutput = await this.llmService.generateJSON(
                        this.manifesto,
                        `Perform Task 1: Stakeholder Identification for ${projectContext.companyProfile.name} (${projectContext.companyProfile.industry}).
                        Suggest a list of stakeholder groups with default AA1000 attribute scores.`,
                        { inputContext: { ...inputContext, task: 'IdentifyStakeholders' } }
                    );

                    const outputArtifact: AgentOutputArtifact = {
                        agent_role: 'StakeholderAgent',
                        status: 'complete',
                        insight_payload: identificationOutput,
                        next_step_recommendation: 'Review stakeholders and proceed to Assessment Design.',
                        ready_for: 'StakeholderAgent' // Self-loop or UI
                    };
                    return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);
                } catch (error) {
                    this.log(`LLM Error (Identification): ${error}`);
                    return this.createMessage('USER', 'INFORM', { error: 'Failed to identify stakeholders' }, message);
                }
            } else if (task === 'DesignEngagementPlan' || task === 'DesignAssessment') {
                this.log('Starting Assessment Design...');
                const issueListArtifact = message.content.potentialIssues as AgentOutputArtifact;

                if (!issueListArtifact) {
                    return this.createMessage('USER', 'INFORM', { error: 'Missing Issue List for Assessment Design.' }, message);
                }

                try {
                    const designOutput = await this.llmService.generateJSON(
                        this.manifesto,
                        `Perform Task 2: Assessment Design for ${projectContext.companyProfile.name}.
                        For the provided "Candidate Topics", generate survey questions and impact scenarios (Positive/Negative).`,
                        {
                            inputContext: {
                                ...inputContext,
                                task: 'DesignAssessment',
                                candidate_topics: issueListArtifact.insight_payload
                            }
                        }
                    );

                    const outputArtifact: AgentOutputArtifact = {
                        agent_role: 'StakeholderAgent',
                        status: 'complete',
                        insight_payload: designOutput,
                        next_step_recommendation: 'Distribute surveys or simulate responses.',
                        ready_for: 'ImpactAnalyzerAgent'
                    };
                    return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);
                } catch (error) {
                    this.log(`LLM Error (Design): ${error}`);
                    return this.createMessage('USER', 'INFORM', { error: 'Failed to design assessment' }, message);
                }
            }
        }
    }

}

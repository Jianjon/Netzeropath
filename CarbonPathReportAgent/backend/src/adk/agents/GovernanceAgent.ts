import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { TCFD_ROLE_CARDS } from '../prompts/TCFD_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../types/ProjectContext';

export class GovernanceAgent extends BaseAgent {
    constructor() {
        super(
            'GovernanceAgent',
            'Governance Expert',
            'Establishes the "Tone from the Top" and ensures board oversight.',
            TCFD_ROLE_CARDS.GovernanceAgent
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // Handle ACTION with ProjectContext provided directly
        if (message.type === 'ACTION' && message.content.task === 'Draft Governance Chapter') {
            this.log('Starting Governance Chapter drafting...');

            // Get ProjectContext from message content (provided by Orchestrator)
            const projectContext = message.content.projectContext as ProjectContext;

            if (!projectContext) {
                this.log('Project Context missing in message.');
                return this.createMessage(message.from, 'INFORM',
                    { error: 'Project Context missing. Please complete Onboarding.' }, message);
            }

            this.log(`Got Project Context for ${projectContext.companyProfile.name}. Generating Governance Structure...`);

            // Construct the Agent Input Context
            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'tcfd_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {}, // Governance is usually the first step
                user_override: {}
            };

            // REAL LLM GENERATION
            try {
                const governanceOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    `Generate a Structured Governance Summary for ${projectContext.companyProfile.name}.
                     Refer to the "Input" and "Output" sections in your Role Card.
                     Focus on the distinction between "Oversight Layer" (Board) and "Execution Layer" (Management).
                     Ensure you address the "Quality Standards" (Role Clarity, Reporting Frequency, Remuneration Linkage).
                     Output must be a valid JSON object matching the "Output" structure defined in your Role Card.`,
                    { inputContext }
                );

                this.log('LLM Generation Successful.');

                // Construct Standard Output Artifact
                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'GovernanceAgent',
                    status: 'complete',
                    insight_payload: governanceOutput,
                    next_step_recommendation: 'Review the Governance Structure and proceed to Risk Identification.',
                    ready_for: 'ConsultantAgent'
                };

                this.log('Governance Output Generated Successfully');

                // Return output to caller (Orchestrator)
                return this.createMessage(message.from, 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage(message.from, 'INFORM',
                    { error: 'Failed to generate Governance Structure' }, message);
            }
        }
    }
}

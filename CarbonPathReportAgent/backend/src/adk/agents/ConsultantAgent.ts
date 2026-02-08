import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { TCFD_ROLE_CARDS } from '../prompts/TCFD_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../types/ProjectContext';

export class ConsultantAgent extends BaseAgent {
    constructor() {
        super(
            'ConsultantAgent',
            'Risk & Opportunity Identifier',
            'Identifies potential climate risks and opportunities based on industry and region.',
            TCFD_ROLE_CARDS.ConsultantAgent
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // 1. Handle START_TASK with Direct Context
        if (message.type === 'ACTION' && message.content.task === 'Identify Climate Risks') {
            this.log('Starting Risk Identification...');
            const projectContext = message.content.projectContext as ProjectContext;

            if (!projectContext) {
                this.log('Project Context missing.');
                return this.createMessage('USER', 'INFORM', { error: 'Project Context missing.' }, message);
            }

            this.log(`Got Project Context for ${projectContext.companyProfile.name}. Generating Risk Library...`);

            // Construct the Agent Input Context
            const inputContext: AgentInputContext = {
                netzeropath_context: projectContext,
                wrapper_context: {
                    moduleId: 'tcfd_module',
                    dbSessionId: 'session_mock',
                    lifecycleState: 'RUNNING'
                },
                upstream_intelligence: {},
                user_override: {}
            };

            // REAL LLM GENERATION
            try {
                const retrievedContext = message.content.retrievedContext as string | undefined;
                const contextPrompt = retrievedContext
                    ? `\n\n[Context from Governance Structure]\nThe following is the company's governance structure. Ensure identified risks align with this context:\n${retrievedContext}`
                    : '';

                const riskLibrary = await this.llmService.generateJSON(
                    this.manifesto,
                    `Generate a Dynamic Risk Library for a company in the ${projectContext.companyProfile.industry} industry located in ${projectContext.companyProfile.region}.
                        Refer to the "Input" and "Output" sections in your Role Card.
                        Ensure you cover all 11 categories (Transition: Policy, Tech, Market, Reputation; Physical: Acute, Chronic; Opportunities: Resource, Energy, Product, Market, Resilience).
                        Output must be a valid JSON object matching the "Output" structure defined in your Role Card.${contextPrompt}`,
                    { inputContext }
                );

                this.log('LLM Generation Successful.');

                // Construct Standard Output Artifact
                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'ConsultantAgent',
                    status: 'complete',
                    insight_payload: riskLibrary,
                    next_step_recommendation: 'Review the Risk Library and proceed to Materiality Assessment.',
                    ready_for: 'RiskAssetMappingAgent'
                };

                // Return Output Directly to Orchestrator
                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to generate Risk Library' }, message);
            }
        }
    }
}

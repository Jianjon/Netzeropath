import { BaseAgent } from '../../core/BaseAgent';
import { AgentMessage } from '../../core/types';
import { MATERIALITY_ROLE_CARDS } from '../../prompts/Materiality_RoleCards';
import { AgentInputContext, AgentOutputArtifact, ProjectContext } from '../../types/ProjectContext';
import * as fs from 'fs';
import * as path from 'path';
import { RAGService } from '../../../services/RAGService';



export class IndustryAnalystAgent extends BaseAgent {
    private ragService?: RAGService;

    constructor(ragService?: RAGService) {
        super(
            MATERIALITY_ROLE_CARDS.IndustryAnalystAgent.role,
            MATERIALITY_ROLE_CARDS.IndustryAnalystAgent.name,
            MATERIALITY_ROLE_CARDS.IndustryAnalystAgent.description,
            MATERIALITY_ROLE_CARDS.IndustryAnalystAgent.systemPrompt
        );
        this.ragService = ragService;
    }

    private loadLocalNotesExamples(): any[] {

        try {
            // Path to the RAG Knowledge Base JSON
            // Assuming the agent is running from backend root or similar, we try to find the file relative to CWD or __dirname
            // For robustness in this environment, we'll try a few paths or use the absolute path we know exists
            // Ideally this should be config-driven, but for now we hardcode the known location for this specific user request
            const possiblePaths = [
                path.join(process.cwd(), '..', 'RAG_Knowledge_Base', '2_ESG_Reporting', 'Regulations', 'Materiality_Issues_From_Notes.json'), // If CWD is backend
                path.join(process.cwd(), 'RAG_Knowledge_Base', '2_ESG_Reporting', 'Regulations', 'Materiality_Issues_From_Notes.json'),      // If CWD is root
                '/Users/jon/Desktop/Antigravity開發/NetZeroPath ESGxAgent/RAG_Knowledge_Base/2_ESG_Reporting/Regulations/Materiality_Issues_From_Notes.json' // Fallback absolute
            ];

            for (const p of possiblePaths) {
                if (fs.existsSync(p)) {
                    const content = fs.readFileSync(p, 'utf-8');
                    const issues = JSON.parse(content);
                    // Return 3 random examples
                    return issues.sort(() => 0.5 - Math.random()).slice(0, 3);
                }
            }
            return [];
        } catch (error) {
            console.warn('Failed to load local notes examples:', error);
            return [];
        }
    }


    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        if (message.type === 'ACTION' && message.content.task === 'Identify Potential Issues') {
            this.log('Starting Industry Analysis...');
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

            // 1. Load Local Examples (Legacy/Fallback)
            const localNotesExamples = this.loadLocalNotesExamples();
            const examplesString = localNotesExamples.length > 0
                ? JSON.stringify(localNotesExamples, null, 2)
                : "No local examples found.";

            // 2. RAG Search (New)
            let ragContext = "";
            if (this.ragService) {
                try {
                    this.log('Searching Knowledge Base for relevant regulations...');
                    const query = `Material ESG issues for ${projectContext.companyProfile.industry} industry in ${projectContext.companyProfile.region}`;
                    const searchResults = await this.ragService.search(query, { topK: 3, minScore: 0.6 });

                    if (searchResults.length > 0) {
                        ragContext = searchResults.map((r: any) => `- ${r.text}`).join('\n');
                        this.log(`Found ${searchResults.length} relevant documents.`);
                    } else {
                        this.log('No relevant documents found in Knowledge Base.');
                    }
                } catch (error) {
                    console.error('RAG Search failed:', error);
                }
            }


            try {
                const prompt = `Analyze the industry context for ${projectContext.companyProfile.name} (${projectContext.companyProfile.industry}).
                    Identify a comprehensive "Long List" of 15-20 potential material issues based on GRI and SASB standards.
                    Focus on issues relevant to the "${projectContext.companyProfile.region}" region.
                    
                    ${ragContext ? `\nHere are some relevant regulations and standards from our Knowledge Base:\n${ragContext}\n` : ''}

                    Here are some examples of "Local Notes" issues to guide your style (you may generate similar custom issues if needed):
                    ${examplesString}`;

                const analysisOutput = await this.llmService.generateJSON(
                    this.manifesto,
                    prompt,
                    { inputContext }
                );


                this.log('Industry Analysis Successful.');

                const outputArtifact: AgentOutputArtifact = {
                    agent_role: 'IndustryAnalystAgent',
                    status: 'complete',
                    insight_payload: analysisOutput,
                    next_step_recommendation: 'Proceed to Stakeholder Engagement Design.',
                    ready_for: 'StakeholderAgent'
                };

                return this.createMessage('Orchestrator', 'INFORM', outputArtifact, message);

            } catch (error) {
                this.log(`LLM Error: ${error}`);
                return this.createMessage('USER', 'INFORM', { error: 'Failed to identify issues' }, message);
            }
        }
    }
}


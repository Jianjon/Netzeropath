import { createRAGService } from './RAGService';
import { TextChunk } from './SemanticChunker';

export class ContentIndexer {
    private ragService;

    constructor(apiKey?: string) {
        // Initialize RAG Service
        const key = apiKey || process.env.GOOGLE_API_KEY || '';
        this.ragService = createRAGService(key);
    }

    /**
     * Index Risk Library
     */
    async indexRiskLibrary(projectId: string, data: any): Promise<void> {
        if (!data || !data.insight_payload) return;

        const documentId = `generated_${projectId}_RiskLibrary`;
        const documentName = `[Generated] Risk Library (${projectId})`;
        const chunks: TextChunk[] = [];

        // 1. Index Risks
        if (data.insight_payload.risks) {
            data.insight_payload.risks.forEach((risk: any, index: number) => {
                chunks.push({
                    index: chunks.length,
                    text: `Risk: ${risk.title}\nCategory: ${risk.category}\nDescription: ${risk.description}\nTime Horizon: ${risk.timeHorizon}\nValue Chain: ${risk.valueChainStage}`,
                    metadata: {
                        chunkType: 'paragraph',
                        projectId,
                        type: 'generated_content',
                        contentType: 'RiskLibrary',
                        itemType: 'risk',
                        itemId: risk.id
                    }
                });
            });
        }

        // 2. Index Opportunities
        if (data.insight_payload.opportunities) {
            data.insight_payload.opportunities.forEach((opp: any, index: number) => {
                chunks.push({
                    index: chunks.length,
                    text: `Opportunity: ${opp.title}\nDescription: ${opp.description}\nStrategy: ${opp.strategyToRealize}`,
                    metadata: {
                        chunkType: 'paragraph',
                        projectId,
                        type: 'generated_content',
                        contentType: 'RiskLibrary',
                        itemType: 'opportunity',
                        itemId: opp.id
                    }
                });
            });
        }

        if (chunks.length > 0) {
            await this.ragService.indexContent(documentId, documentName, chunks);
            console.log(`[ContentIndexer] Indexed Risk Library for project ${projectId}`);
        }
    }

    /**
     * Index Governance Output
     */
    async indexGovernance(projectId: string, data: any): Promise<void> {
        if (!data || !data.insight_payload) return;

        const documentId = `generated_${projectId}_GovernanceOutput`;
        const documentName = `[Generated] Governance Structure (${projectId})`;
        const chunks: TextChunk[] = [];

        const governance = data.insight_payload;

        // Board Oversight
        if (governance.board_oversight) {
            chunks.push({
                index: chunks.length,
                text: `Governance - Board Oversight: ${governance.board_oversight}`,
                metadata: {
                    chunkType: 'paragraph',
                    projectId,
                    type: 'generated_content',
                    contentType: 'GovernanceOutput',
                    section: 'board_oversight'
                }
            });
        }

        // Management Role
        if (governance.management_role) {
            chunks.push({
                index: chunks.length,
                text: `Governance - Management Role: ${governance.management_role}`,
                metadata: {
                    chunkType: 'paragraph',
                    projectId,
                    type: 'generated_content',
                    contentType: 'GovernanceOutput',
                    section: 'management_role'
                }
            });
        }

        if (chunks.length > 0) {
            await this.ragService.indexContent(documentId, documentName, chunks);
            console.log(`[ContentIndexer] Indexed Governance Output for project ${projectId}`);
        }
    }

    // Add other indexers as needed (Materiality, Scenarios, etc.)
}

export const contentIndexer = new ContentIndexer();

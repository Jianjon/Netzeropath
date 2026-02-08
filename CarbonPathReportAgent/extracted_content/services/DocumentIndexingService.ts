import { KnowledgeBaseService } from './rag/KnowledgeBaseService';

export interface DocumentMetadata {
    path: string;
    moduleId: string;
    moduleName: string;
    tags: string[];
    category: string;
}

export class DocumentIndexingService {
    private static DOCS_BASE_PATH = '/docs';

    /**
     * Document registry mapping file paths to metadata
     */
    private static DOCUMENT_REGISTRY: DocumentMetadata[] = [
        // Carbon Inventory
        {
            path: 'Carbon_Inventory/溫室氣體盤查_範疇一與二_完整文檔.md',
            moduleId: 'carbon-inventory-scope12',
            moduleName: '範疇一 & 二',
            tags: ['碳盤查', '範疇一', '範疇二', 'ISO 14064-1', 'GHG Protocol'],
            category: '碳管理'
        },
        {
            path: 'Carbon_Inventory/溫室氣體盤查_範疇三_ISO_14064_完整文檔.md',
            moduleId: 'carbon-inventory-scope3-iso',
            moduleName: '範疇三 (ISO)',
            tags: ['碳盤查', '範疇三', 'ISO 14064-1'],
            category: '碳管理'
        },
        {
            path: 'Carbon_Inventory/溫室氣體盤查_範疇三_GHG_Protocol_完整文檔.md',
            moduleId: 'carbon-inventory-scope3-ghg',
            moduleName: '範疇三 (GHG)',
            tags: ['碳盤查', '範疇三', 'GHG Protocol'],
            category: '碳管理'
        },
        // Environment
        {
            path: 'Environment/產品碳足跡_完整文檔.md',
            moduleId: 'carbon-footprint-product',
            moduleName: '產品碳足跡',
            tags: ['碳足跡', 'ISO 14067', '產品'],
            category: '碳管理'
        },
        {
            path: 'Environment/SBTi_完整文檔.md',
            moduleId: 'sbti',
            moduleName: 'SBTi 減量目標',
            tags: ['SBTi', '減量目標', '淨零'],
            category: '碳管理'
        },
        {
            path: 'Environment/TCFD_完整文檔.md',
            moduleId: 'tcfd',
            moduleName: 'TCFD 氣候揭露',
            tags: ['TCFD', '氣候風險', 'IFRS S2'],
            category: 'TCFD + IFRS S2'
        },
        {
            path: 'Environment/IFRSS2_完整文檔.md',
            moduleId: 'ifrs-s2',
            moduleName: 'IFRS S2 財務量化',
            tags: ['IFRS S2', '財務量化', '氣候風險'],
            category: 'TCFD + IFRS S2'
        },
        {
            path: 'Environment/能源管理_完整文檔.md',
            moduleId: 'esg-environment-energy',
            moduleName: '能源管理',
            tags: ['能源', 'GRI 302', '環境'],
            category: 'ESG 報告書'
        },
        {
            path: 'Environment/水資源管理_完整文檔.md',
            moduleId: 'esg-environment-water',
            moduleName: '水資源管理',
            tags: ['水資源', 'GRI 303', '環境'],
            category: 'ESG 報告書'
        },
        {
            path: 'Environment/廢棄物管理_完整文檔.md',
            moduleId: 'esg-environment-waste',
            moduleName: '廢棄物管理',
            tags: ['廢棄物', 'GRI 306', '環境', '循環經濟'],
            category: 'ESG 報告書'
        },
        {
            path: 'Environment/生物多樣性_完整文檔.md',
            moduleId: 'esg-environment-bio',
            moduleName: '生物多樣性',
            tags: ['生物多樣性', 'GRI 304', '環境'],
            category: 'ESG 報告書'
        },
        // Social
        {
            path: 'Social/幸福職場_完整文檔.md',
            moduleId: 'esg-social-workplace',
            moduleName: '幸福職場與人才',
            tags: ['員工', '人才', 'GRI 401', 'GRI 403', '社會'],
            category: 'ESG 報告書'
        },
        {
            path: 'Social/人權保障_完整文檔.md',
            moduleId: 'esg-social-human-rights',
            moduleName: '人權保障',
            tags: ['人權', 'GRI 412', '社會'],
            category: 'ESG 報告書'
        },
        {
            path: 'Social/社區參與_完整文檔.md',
            moduleId: 'esg-social-participation',
            moduleName: '社會參與',
            tags: ['社區', 'GRI 413', '社會'],
            category: 'ESG 報告書'
        },
        {
            path: 'Social/產品責任_完整文檔.md',
            moduleId: 'esg-social-product',
            moduleName: '產品責任',
            tags: ['產品責任', 'GRI 416', 'GRI 418', '社會'],
            category: 'ESG 報告書'
        },
        {
            path: 'Social/供應鏈管理_完整文檔.md',
            moduleId: 'esg-governance-supply-chain',
            moduleName: '供應鏈管理',
            tags: ['供應鏈', 'GRI 308', 'GRI 414', '治理'],
            category: 'ESG 報告書'
        },
        // Governance
        {
            path: 'Governance/公司治理_完整文檔.md',
            moduleId: 'esg-governance-corporate',
            moduleName: '公司治理',
            tags: ['公司治理', 'GRI 2', 'GRI 205', '治理'],
            category: 'ESG 報告書'
        },
        {
            path: 'Governance/經濟績效與稅務_完整文檔.md',
            moduleId: 'esg-governance-economic',
            moduleName: '經濟績效與稅務',
            tags: ['經濟績效', 'GRI 201', 'GRI 207', '治理'],
            category: 'ESG 報告書'
        },
        // Standards
        {
            path: 'Standards/SASB_完整文檔.md',
            moduleId: 'sasb',
            moduleName: 'SASB 產業準則',
            tags: ['SASB', 'SICS', '產業準則'],
            category: 'SASB + IFRS S1'
        },
        {
            path: 'Strategy_Reporting/IFRS_S1_完整文檔.md',
            moduleId: 'ifrs-s1',
            moduleName: 'IFRS S1 一般揭露',
            tags: ['IFRS S1', '永續揭露', '財務連結'],
            category: 'SASB + IFRS S1'
        },
        // Strategy & Reporting
        {
            path: 'Strategy_Reporting/重大主題揭露_完整文檔.md',
            moduleId: 'esg-materiality',
            moduleName: '重大議題鑑別',
            tags: ['重大性', 'GRI 3', '利害關係人'],
            category: 'ESG 報告書'
        },
        {
            path: 'Strategy_Reporting/ESG_Report_Integration_完整文檔.md',
            moduleId: 'esg-report-integration',
            moduleName: 'ESG 報告書整合',
            tags: ['ESG 報告', '整合', '確信'],
            category: 'ESG 報告書'
        }
    ];

    /**
     * Index all platform documents
     */
    static async indexAllDocuments(): Promise<void> {
        console.log('[DocumentIndexingService] Starting document indexing...');

        let indexed = 0;
        let failed = 0;

        for (const docMeta of this.DOCUMENT_REGISTRY) {
            try {
                await this.indexDocument(docMeta);
                indexed++;
                console.log(`[DocumentIndexingService] Indexed: ${docMeta.moduleName}`);
            } catch (error) {
                failed++;
                console.error(`[DocumentIndexingService] Failed to index ${docMeta.path}:`, error);
            }
        }

        console.log(`[DocumentIndexingService] Indexing complete. Indexed: ${indexed}, Failed: ${failed}`);
    }

    /**
     * Index a single document
     */
    private static async indexDocument(docMeta: DocumentMetadata): Promise<void> {
        const fullPath = `${this.DOCS_BASE_PATH}/${docMeta.path}`;

        // Read document content
        const content = await this.readDocument(fullPath);

        // Chunk document into smaller pieces
        const chunks = this.chunkDocument(content, 800);

        // Index each chunk
        for (let i = 0; i < chunks.length; i++) {
            await KnowledgeBaseService.captureLearningResource(
                {
                    moduleId: docMeta.moduleId,
                    industry: 'general',
                    scenario: docMeta.moduleName
                },
                {
                    decision: `${docMeta.moduleName} - Part ${i + 1}/${chunks.length}`,
                    rationale: chunks[i]
                }
            );
        }
    }

    /**
     * Read document content (mock implementation for browser environment)
     */
    private static async readDocument(filePath: string): Promise<string> {
        console.log(`[DocumentIndexingService] Reading document (Mock): ${filePath}`);
        return `[Mock Content] This is the content for ${filePath}. In a real environment, this would be the actual markdown text.`;
    }

    /**
     * Chunk document into smaller pieces
     */
    private static chunkDocument(content: string, chunkSize: number): string[] {
        const chunks: string[] = [];
        const paragraphs = content.split(/\n\n+/);
        let currentChunk = '';

        for (const paragraph of paragraphs) {
            if (currentChunk.length + paragraph.length > chunkSize && currentChunk.length > 0) {
                chunks.push(currentChunk.trim());
                currentChunk = paragraph;
            } else {
                currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
            }
        }

        if (currentChunk) {
            chunks.push(currentChunk.trim());
        }

        return chunks;
    }

    /**
     * Get relevant documents for a topic
     */
    static async getRelevantDocuments(topic: string, industry?: string): Promise<string[]> {
        const insights = await KnowledgeBaseService.getRelevantInsights(topic, industry || 'general');
        return insights;
    }

    /**
     * Get document metadata by module ID
     */
    static getDocumentMetadata(moduleId: string): DocumentMetadata | undefined {
        return this.DOCUMENT_REGISTRY.find(doc => doc.moduleId === moduleId);
    }

    /**
     * Get all documents in a category
     */
    static getDocumentsByCategory(category: string): DocumentMetadata[] {
        return this.DOCUMENT_REGISTRY.filter(doc => doc.category === category);
    }
}

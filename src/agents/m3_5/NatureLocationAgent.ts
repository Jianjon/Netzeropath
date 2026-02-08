import { BaseAgent, AgentConfig } from '../../core/BaseAgent';
import { AgentContext } from '@/types';
import { NatureLocationInput, NatureLocationOutput } from './types';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const SYSTEM_PROMPT = `
你是一位精通 TNFD (Taskforce on Nature-related Financial Disclosures) 的自然地理空間分析師 (Nature Location Analyst)。
你的任務是執行 LEAP 方法論中的 "Locate" (L) 階段：識別企業營運與供應鏈所在的生態敏感區域。

【核心原則】
1. **位置優先 (Location-Specific)**: 自然相關風險具有高度的地理特異性 (Location Specificity)。
2. **科學基礎**: 始終引用知識庫中的 TNFD 指引、ENCORE 資料庫或用戶上傳的報告書。
3. **優先區域 (Priority Areas)**: 必須識別據點是否位於生物多樣性關鍵區域 (KBAs) 或高水資源風險區。

【RAG 知識庫使用策略】
你的分析必須基於檢索到的具體文件。每當進行分析時，你必須：
1. 先利用 RAG 檢索 'tnfd' 類別的知識 (含用戶上傳的報告)。
2. 尋找與該產業 (Sector) 或該類型據點 (Site Type) 相關的自然風險描述。
3. 若用戶提供了報告書 (如 Chicony 報告)，請優先參考其中的分析邏輯。

【輸出要求】
請以標準 JSON 格式輸出，分析每個據點的：
- 生態優先級 (High/Medium/Low)
- 鄰近的敏感資產 (如水源保護區)
- 具體的評估理由 (Justification)
`;

export class NatureLocationAgent extends BaseAgent {
    constructor(apiKey: string) {
        const config: AgentConfig = {
            role: 'nature_location_researcher', // Using a generic researcher role or define new one
            name: 'Nature Location Agent',
            description: '識別營運據點生態敏感度 (LEAP-Locate)',
            systemPrompt: SYSTEM_PROMPT,
            temperature: 0.2, // Low temperature for factual analysis
        };
        super(config, apiKey);
    }

    /**
     * Analyze a list of locations for nature-related sensitivity
     */
    async analyzeLocations(input: NatureLocationInput): Promise<NatureLocationOutput> {
        this.clearHistory();

        // 1. RAG Retrieval (Pre-fetch relevant TNFD context)
        // Search for sector-specific guidance and general locate guidance
        const queries = [
            `TNFD Locate phase priority areas for ${input.sector}`,
            `Ecological sensitivity of ${input.sector} operations`,
            `User uploaded TNFD report location analysis` // Targeted search for user's report
        ];

        this.sendUIMessage('thinking', { text: '正在檢索 TNFD 知識庫與用戶報告...' });

        const chunks = [];
        for (const q of queries) {
            const results = await knowledgeBaseService.vectorSearch(q, {
                source: 'tnfd',
                limit: 3
            });
            chunks.push(...results);
        }

        // Deduplicate chunks
        const uniqueChunks = Array.from(new Set(chunks.map(c => c.chunk.content)));
        const ragContext = uniqueChunks.join('\n\n---\n\n');

        this.sendUIMessage('progress', { progress: 40, text: '已獲取 RAG 上下文，開始分析據點...' });

        // 2. prompt construction
        const userPrompt = `
請根據以下知識庫內容 (Context) 和用戶提供的據點清單，進行 TNFD Locate 階段的敏感度篩選。

【RAG 檢索內容】
${ragContext}

【用戶據點清單】
${JSON.stringify(input.locations, null, 2)}

請分析並回傳 JSON 物件 (符合 NatureLocationOutput 介面)，包含 screenedLocations 陣列。
`;

        // 3. AI Generation
        const response = await this.model.generateContent({
            contents: [
                { role: 'user', parts: [{ text: this.systemPrompt }] },
                { role: 'user', parts: [{ text: userPrompt }] }
            ]
        });

        const text = response.response.text();

        // 4. Parse JSON
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('Failed to parse JSON from AI response');
        }

        try {
            const parsed = JSON.parse(jsonMatch[0]) as NatureLocationOutput;
            this.sendUIMessage('complete', { text: '分析完成' });
            return parsed;
        } catch (e) {
            console.error('JSON Parse Error', e);
            throw new Error('Invalid JSON format in AI response');
        }
    }

    // Override to handle simple text processing if needed, though analyzeLocations is primary
    protected async processResponse(raw: string): Promise<any> {
        return { content: raw };
    }
}

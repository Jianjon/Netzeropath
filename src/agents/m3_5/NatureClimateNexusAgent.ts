import { BaseAgent, AgentConfig } from '../../core/BaseAgent';
import { AgentContext } from '@/types';
import { NatureClimateNexusInput, NatureClimateNexusOutput } from './types';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const SYSTEM_PROMPT = `
你是一位精通氣候與自然交互作用 (Climate-Nature Nexus) 的分析師。
你的任務是分析 TCFD 識別的氣候風險 (Physical/Transition Risks) 如何與 TNFD 識別的生態敏感區域產生交互作用。

【分析核心】
1. **加劇效應 (Amplification)**: 氣候變遷 (如乾旱) 是否會加劇該地點的自然脆弱性 (如水資源壓力)？
2. **權衡與綜效 (Trade-offs & Synergies)**: 氣候轉型措施 (如種植生質能源作物) 是否會破壞當地生物多樣性？
3. **生態緩衝 (Nature as Buffer)**: 該地的生態系統 (如紅樹林) 是否能減緩氣候實體風險？

【RAG 知識庫使用策略】
分析時，請檢索 'tnfd' 與 'tcfd' 相關指引，查找該產業在氣候與自然交互作用上的常見模式。

【輸出要求】
請回傳符合 NatureClimateNexusOutput 介面的 JSON 物件，具體描述每個交互作用點。
`;

export class NatureClimateNexusAgent extends BaseAgent {
    constructor(apiKey: string) {
        const config: AgentConfig = {
            role: 'analyst', // Using generic analyst role
            name: 'Nature Climate Nexus Agent',
            description: '分析氣候與自然風險的交互作用 (Climate-Nature Nexus)',
            systemPrompt: SYSTEM_PROMPT,
            temperature: 0.2,
        };
        super(config, apiKey);
    }

    async analyzeNexus(input: NatureClimateNexusInput): Promise<NatureClimateNexusOutput> {
        this.clearHistory();

        this.sendUIMessage('thinking', { text: '正在分析氣候與自然交互作用...' });

        // 1. RAG Retrieval
        // Search for nexus examples in the user's specific context (locations + risks)
        const locationKeywords = input.locations.map(l => l.biomes.join(' ')).join(' ');
        const riskKeywords = input.climateRisks.map(r => r.description).join(' ');

        const q = `Climate nature nexus interactions for ${locationKeywords} and ${riskKeywords}`;

        const results = await knowledgeBaseService.vectorSearch(q, {
            source: 'tnfd',
            limit: 3
        });

        const ragContext = results.map(r => r.chunk.content).join('\n---\n');

        // 2. Build User Prompt
        const userPrompt = `
請分析以下據點與氣候風險的交互作用：

【RAG 參考資訊】
${ragContext}

【據點資料 (Locations)】
${JSON.stringify(input.locations, null, 2)}

【氣候風險 (Climate Risks)】
${JSON.stringify(input.climateRisks, null, 2)}

請產出 JSON，包含 nexusAnalysis 陣列。
`;

        // 3. Generate
        const response = await this.model.generateContent({
            contents: [
                { role: 'user', parts: [{ text: this.systemPrompt }] },
                { role: 'user', parts: [{ text: userPrompt }] }
            ]
        });

        const text = response.response.text();
        const jsonMatch = text.match(/\{[\s\S]*\}/);

        if (!jsonMatch) throw new Error('Failed to parse JSON');

        try {
            const parsed = JSON.parse(jsonMatch[0]) as NatureClimateNexusOutput;
            this.sendUIMessage('complete', { text: '交互作用分析完成' });
            return parsed;
        } catch (e) {
            console.error(e);
            throw new Error('Invalid JSON');
        }
    }

    protected async processResponse(raw: string): Promise<any> {
        return { content: raw };
    }
}

import { BaseAgent, AgentConfig } from '../../core/BaseAgent';
import { AgentContext } from '@/types';
import { NatureFinancialRiskInput, NatureFinancialRiskOutput } from './types';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const SYSTEM_PROMPT = `
你是一位精通自然相關財務風險 (Nature-related Financial Risks) 的財務分析師。
你的任務是執行 TNFD LEAP 方法論中的 "Assess" (A) 階段：評估自然依賴與衝擊對企業財務的潛在影響。

【風險分類】
1. **實體風險 (Physical Risks)**: 自然生態系統退化 (如水源枯竭、土壤流失) 對企業營運的直接影響。
2. **轉型風險 (Transition Risks)**: 政策法規 (如生物多樣性法案)、市場偏好改變、技術變革所帶來的風險。

【機會 (Opportunities)】
透過復育自然或採用自然解方 (Nature-based Solutions) 所帶來的財務效益。
例如：提升用水效率降低成本、參與碳/生物多樣性信用交易。

【RAG 知識庫使用策略】
分析時，必須檢索 'tnfd' 指引中關於該產業的 "Financial Impact Pathways"。

【輸出要求】
請回傳符合 NatureFinancialRiskOutput 介面的 JSON 物件。
針對每個風險，請估計其對財務報表項目 (營收、成本、資產價值) 的影響。
`;

export class FinancialRiskAgent extends BaseAgent {
    constructor(apiKey: string) {
        const config: AgentConfig = {
            role: 'finance',
            name: 'Nature Financial Risk Agent',
            description: '評估自然相關財務風險與機會 (LEAP-Assess)',
            systemPrompt: SYSTEM_PROMPT,
            temperature: 0.2,
        };
        super(config, apiKey);
    }

    async assessFinancialRisks(input: NatureFinancialRiskInput): Promise<NatureFinancialRiskOutput> {
        this.clearHistory();
        this.sendUIMessage('thinking', { text: `正在評估 ${input.sector} 的自然相關財務風險...` });

        // 1. RAG
        const q = `${input.sector} nature-related financial risks transition physical`;
        const results = await knowledgeBaseService.vectorSearch(q, {
            source: 'tnfd',
            limit: 3
        });
        const ragContext = results.map(r => r.chunk.content).join('\n---\n');

        // 2. Prompt
        const userPrompt = `
請評估以下自然依賴與衝擊的財務後果：

【已識別的依賴與衝擊】
依賴: ${JSON.stringify(input.dependencies)}
衝擊: ${JSON.stringify(input.impacts)}

【RAG 參考資訊】
${ragContext}

請產出 JSON，包含 risks 與 opportunities 陣列，並明確指出受影響的財務項目 (Revenue/Cost/Assets)。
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
            const parsed = JSON.parse(jsonMatch[0]) as NatureFinancialRiskOutput;
            this.sendUIMessage('complete', { text: '財務風險評估完成' });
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

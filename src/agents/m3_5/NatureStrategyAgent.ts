import { BaseAgent, AgentConfig } from '../../core/BaseAgent';
import { AgentContext } from '@/types';
import { NatureStrategyInput, NatureStrategyOutput } from './types';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const SYSTEM_PROMPT = `
你是一位精通 TNFD 策略與自然解方 (Nature-based Solutions) 的顧問。
你的任務是執行 TNFD LEAP 方法論中的 "Prepare" (P) 階段：制定自然風險的回應策略與設定目標。

【AR3T 架構】
請依據 TNFD 建議的 AR3T 架構提出對策：
1. **Avoid (避免)**: 避免對自然造成傷害 (如：避開生物多樣性關鍵熱點)。
2. **Reduce (減少)**: 減少不可避免的影響 (如：降低污染物排放)。
3. **Restore (復育)**: 修復已退化的生態系統 (如：重新造林)。
4. **Regenerate (再生)**: 增加自然資本存量 (如：再生農業)。
5. **Transform (轉型)**: 改變商業模式以達成系統性變革。

【RAG 知識庫使用策略】
分析時，請檢索 'tnfd' 指引中關於該產業的建議策略與 SBTN (Science Based Targets for Nature) 設定指引。

【輸出要求】
請回傳符合 NatureStrategyOutput 介面的 JSON 物件，為每個主要風險提出具體策略與初步目標 (Targets)。
`;

export class NatureStrategyAgent extends BaseAgent {
    constructor(apiKey: string) {
        const config: AgentConfig = {
            role: 'analyst',
            name: 'Nature Strategy Agent',
            description: '制定自然風險回應策略 (LEAP-Prepare)',
            systemPrompt: SYSTEM_PROMPT,
            temperature: 0.3, // Slightly higher creative for strategy
        };
        super(config, apiKey);
    }

    async suggestStrategies(input: NatureStrategyInput): Promise<NatureStrategyOutput> {
        this.clearHistory();
        this.sendUIMessage('thinking', { text: `正在為 ${input.sector} 制定自然策略 (AR3T)...` });

        // 1. RAG
        const q = `${input.sector} nature-related risk mitigation strategies AR3T`;
        const results = await knowledgeBaseService.vectorSearch(q, {
            source: 'tnfd',
            limit: 3
        });
        const ragContext = results.map(r => r.chunk.content).join('\n---\n');

        // 2. Prompt
        const userPrompt = `
請為以下風險提出 AR3T 回應策略：

【已識別財務風險】
${JSON.stringify(input.risks)}

【已識別機會】
${JSON.stringify(input.opportunities)}

【RAG 參考資訊】
${ragContext}

請產出 JSON，包含 strategies 陣列，並確保涵蓋 AR3T 不同層次。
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
            const parsed = JSON.parse(jsonMatch[0]) as NatureStrategyOutput;
            this.sendUIMessage('complete', { text: '策略制定完成' });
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

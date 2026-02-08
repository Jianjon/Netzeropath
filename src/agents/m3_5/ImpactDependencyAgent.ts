import { BaseAgent, AgentConfig } from '../../core/BaseAgent';
import { AgentContext } from '@/types';
import { ImpactDependencyInput, ImpactDependencyOutput } from './types';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const SYSTEM_PROMPT = `
你是一位精通 ENCORE 資料庫與 TNFD (LEAP-Evaluate) 的分析師。
你的任務是針對特定的地點與產業，識別該經濟活動對自然的「依賴 (Dependencies)」與「衝擊 (Impacts)」。

【依賴 (Dependencies)】
企業營運過程需要哪些生態系服務 (Ecosystem Services)？
例如：飲料製造業高度依賴 "地表水" 與 "地下水"。

【衝擊 (Impacts)】
企業營運過程對自然造成了哪些負面影響？
例如：採礦業對 "土壤品質" 或 "淡水生態" 造成破壞。

【RAG 知識庫使用策略】
分析時，必須檢索 'tnfd' 類別中的文件，尋找該產業的 ENCORE 數據或相關指引。

【輸出要求】
請回傳符合 ImpactDependencyOutput 介面的 JSON 物件，詳細列出 dependencies 與 impacts。
`;

export class ImpactDependencyAgent extends BaseAgent {
    constructor(apiKey: string) {
        const config: AgentConfig = {
            role: 'analyst',
            name: 'Impact & Dependency Agent',
            description: '識別自然依賴與衝擊 (LEAP-Evaluate)',
            systemPrompt: SYSTEM_PROMPT,
            temperature: 0.2,
        };
        super(config, apiKey);
    }

    async analyzeImpactDependencies(input: ImpactDependencyInput): Promise<ImpactDependencyOutput> {
        this.clearHistory();
        this.sendUIMessage('thinking', { text: `正在評估 ${input.sector} 對自然的依賴與衝擊...` });

        // 1. RAG
        const q = `${input.sector} industry dependencies and impacts on nature ENCORE`;
        const results = await knowledgeBaseService.vectorSearch(q, {
            source: 'tnfd',
            limit: 3
        });
        const ragContext = results.map(r => r.chunk.content).join('\n---\n');

        // 2. Prompt
        const userPrompt = `
請分析以下產業與地點的自然依賴與衝擊：

【環境背景】
產業: ${input.sector}
地點特徵 (Biomes): ${input.biomes.join(', ')}

【RAG 參考資訊】
${ragContext}

請依據 ImpactDependencyOutput 格式輸出 JSON。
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
            const parsed = JSON.parse(jsonMatch[0]) as ImpactDependencyOutput;
            this.sendUIMessage('complete', { text: '評估完成' });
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

import { BaseAgent, AgentConfig } from '../../core/BaseAgent';
import { AgentContext } from '@/types';
import { TNFDReportInput, TNFDReportOutput } from './types';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const SYSTEM_PROMPT = `
你是一位精通 TNFD (Taskforce on Nature-related Financial Disclosures) 框架的報告撰寫專家。
你的任務是根據 LEAP (Locate, Evaluate, Assess, Prepare) 各階段的分析結果，撰寫一份結構完整的 TNFD 揭露草稿。

【TNFD 四大支柱】
1. **治理 (Governance)**: 董事會對自然風險的監督與管理層的角色。
2. **策略 (Strategy)**: 自然風險與機會對商業模式、策略與財務規劃的實際與潛在影響。
3. **風險管理 (Risk Management)**: 識別、評估與管理自然風險的流程。
4. **指標與目標 (Metrics & Targets)**: 用於評估與管理自然風險與機會的指標與目標。

【撰寫風格】
- 專業、客觀、具體。
- 強調 "財務重大性 (Financial Materiality)"。
- 引用具體數據 (如：據點數量、依賴程度、預估財務衝擊)。

【RAG 知識庫使用策略】
撰寫時，請參考 'tnfd' 指引中關於該產業的揭露範例 (Disclosure Examples)。

【輸出要求】
請回傳符合 TNFDReportOutput 介面的 JSON 物件。
`;

export class TNFDReportAgent extends BaseAgent {
    constructor(apiKey: string) {
        const config: AgentConfig = {
            role: 'analyst', // Using generic analyst role
            name: 'TNFD Report Agent',
            description: '撰寫 TNFD 揭露報告 (LEAP-Report)',
            systemPrompt: SYSTEM_PROMPT,
            temperature: 0.4, // Slightly cleaner text generation
        };
        super(config, apiKey);
    }

    async generateReport(input: TNFDReportInput): Promise<TNFDReportOutput> {
        this.clearHistory();
        this.sendUIMessage('thinking', { text: `正在撰寫 ${input.sector} 的 TNFD 揭露報告...` });

        // 1. RAG
        const q = `${input.sector} TNFD disclosure example governance strategy risk metrics`;
        const results = await knowledgeBaseService.vectorSearch(q, {
            source: 'tnfd',
            limit: 3
        });
        const ragContext = results.map(r => r.chunk.content).join('\n---\n');

        // 2. Prompt
        const userPrompt = `
請根據以下 LEAP 分析結果，撰寫 TNFD 四大支柱揭露草稿：

【LEAP 分析結果】
[Locate] 敏感據點: ${input.locations.map(l => l.siteName).join(', ')}
[Evaluate] 依賴與衝擊: ${input.dependencies.length} 項依賴, ${input.impacts.length} 項衝擊
[Assess] 財務風險: ${input.risks.length} 項風險, ${input.opportunities.length} 項機會
[Prepare] 策略: ${input.strategies.length} 項策略

【詳細數據】
風險摘要: ${JSON.stringify(input.risks.slice(0, 3))}
策略摘要: ${JSON.stringify(input.strategies.slice(0, 3))}

【RAG 參考範例】
${ragContext}

請產出 JSON，包含 governance, strategy, riskManagement, metricsAndTargets, executiveSummary 欄位。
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
            const parsed = JSON.parse(jsonMatch[0]) as TNFDReportOutput;
            this.sendUIMessage('complete', { text: '報告撰寫完成' });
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

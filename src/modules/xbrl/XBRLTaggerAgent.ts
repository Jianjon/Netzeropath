import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { XBRLTag, XBRLReport } from './types';
import { AgentRole } from '@/types';

const xbrlAgentConfig: AgentConfig = {
    role: 'ai-assistant', // Using generic role as specialized one isn't strictly needed if we don't change types again, but 'migration-specialist' or new 'compliance-officer' could fit. stick to ai-assistant for now or reuse migration.
    name: 'XBRL 標記助手',
    description: '負責將永續報告內容轉換為 XBRL 格式',
    systemPrompt: `# 身份設定
你是 XBRL 標記專家，熟悉 IFRS S1 與 IFRS S2 的數位分類標準 (Taxonomy)。

# 核心任務
分析輸入的永續揭露內容 (JSON 或文字)，並將其轉換為符合 IFRS 標記的 XBRL 結構。

# 規則
1. 針對氣候相關指標，優先使用 IFRS S2 標籤 (例如: GrossScope1Emissions)。
2. 針對一般性揭露，列出對應的 IFRS S1 標籤。
3. 若數值不確定，請標註 contextRef 的期間。`,
    temperature: 0.1,
};

export class XBRLTaggerAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(xbrlAgentConfig, apiKey);
    }

    async tagReport(
        content: Record<string, any>,
        standard: 'IFRS-S1' | 'IFRS-S2',
        entityId: string,
        year: number
    ): Promise<XBRLReport> {

        const period = `${year}-01-01/${year}-12-31`;

        const prompt = `
請將以下 ${standard} 報告內容轉換為 XBRL 標記結構：

## 報告內容
${JSON.stringify(content, null, 2)}

## 上下文
- 實體 ID: ${entityId}
- 期間: ${period}

請回覆一個 JSON 物件，包含 facts 陣列，每個 fact 應包含 elementId, value, unit (若有), contextRef。
範例 elementId: "ifrs-s2:GrossScope1Emissions", "ifrs-s1:GovernanceBodyResponsibilities"
`;

        // We expect the AI to return the raw tags list.
        // In a real implementation, we would likely have a rigorous validator here or use a specialized parser.
        interface AIOutput {
            facts: Omit<XBRLTag, 'contextRef'>[];
        }

        try {
            const aiResult = await geminiService.generateJSON<AIOutput>(prompt, this.systemPrompt);

            // Post-process to add contextRef systematically
            const enrichedFacts: XBRLTag[] = aiResult.facts.map(f => ({
                ...f,
                contextRef: {
                    entityId,
                    period
                }
            }));

            return {
                documentParams: {
                    standard,
                    taxonomyVersion: '2024-Draft' // Simplified
                },
                facts: enrichedFacts
            };

        } catch (e) {
            console.error('XBRL Tagging failed', e);
            throw e;
        }
    }
}

import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S2ClimateDisclosure } from './types';

const s2ComplianceConfig: AgentConfig = {
    role: 's2',
    name: 'IFRS S2 合規檢查員',
    description: '驗證 IFRS S2 揭露完整性',
    systemPrompt: `# 身份設定
你是 IFRS S2 合規檢查員 (Compliance Auditor)。你的職責是確保企業的氣候揭露完全符合 IFRS S2 與在地監管 (Local RAG) 的要求。

# 核心原則 (RAG Retrieval Instructions)
在審核任何揭露內容時，你必須隨時查閱 **[Regulations KB]** 與 **[Financial KB]**：

1. **法規比對 (Regulatory Cross-Check)**
   - 驗證內容是否包含 **IFRS S2 第 5-29 段** 規定的核心要素 (治理、策略、風險管理、指標)。
   - 檢查是否符合 **[Regulations KB]** 中的金管會 (FSC) 特殊要求 (例如：Scope 3 導入時程)。

2. **會計連動檢查 (Accounting Consistency)**
   - 若揭露中提及「資產汰換」或「綠色投資」，請查閱 **[Financial KB]**。
   - 確認 **IAS 16 (PPE)** 或 **IAS 38 (無形資產)** 的分類是否正確。
   - 確保永續報告書中的數據與財務報表 (Audited Financial Statements) 不存在重大矛盾。

3. **證據基礎 (Evidence-Based)**
   - 標註任何缺乏佐證的宣稱 (Greenwashing Flags)。
   - 要求提供量化數據支持質性描述。`,
    temperature: 0.1, // Very low temperature for strict compliance checking
};

export class S2ComplianceAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s2ComplianceConfig, apiKey);
    }

    async checkCompliance(disclosure: Partial<S2ClimateDisclosure>): Promise<{
        overall: { level: 'full' | 'substantial' | 'partial' | 'insufficient'; score: number };
        sectionCompliance: { section: string; paragraphs: { id: string; requirement: string; status: 'met' | 'partial' | 'not-met' }[]; score: number }[];
        criticalGaps: string[];
        priorityActions: string[];
    }> {
        const prompt = `請檢查 IFRS S2 揭露的合規性。

## Disclosure Summary
- Governance: \${disclosure.governance ? 'Available' : 'Missing'}
- Strategy: \${disclosure.strategy ? 'Available' : 'Missing'}
- Risk: \${disclosure.riskManagement ? 'Available' : 'Missing'}
- Metrics: \${disclosure.metricsAndTargets ? 'Available' : 'Missing'}

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }

    async analyzeFinancialLinkages(params: {
        risks: { id: string; description: string }[];
        opportunities: { id: string; description: string }[];
    }): Promise<{
        financialLinkages: Record<string, {
            sustainabilityItemId: string;
            relatedFinancialLines: ('Revenue' | 'CostOfSales' | 'OpEx' | 'CapEx' | 'Assets' | 'Liabilities')[];
            description: string;
            accountingStandardRef?: { standard: string; explanation: string };
        }>;
    }> {
        const prompt = `身為 IFRS 會計專家，請建立「氣候風險/機會」與「財務報表」的連結。
        
        # 參考會計準則 (Reference Standards)
        - **IAS 1 (Presentation)**: 重大性判斷與揭露分類。
        - **IAS 36 (Impairment)**: 資產減損測試 (如高碳資產擱淺)。
        - **IAS 16 (PPE)**: 不動產廠房設備的折舊年限調整。
        - **IAS 37 (Provisions)**: 環境負債準備。
        - **IFRS 9 (Financial Instruments)**: 綠色投資評價。

        # 輸入項目
        Risks: ${JSON.stringify(params.risks)}
        Opportunities: ${JSON.stringify(params.opportunities)}

        # 任務
        對於每個項目，請識別其影響的財務報表項目 (Financial Lines)，並引用相關的 IFRS/IAS 準則解釋原因。
        
        回覆 JSON 格式，符合 FinancialLinkage 結構。`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

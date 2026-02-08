import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S2ClimateDisclosure } from './types';

const s2IntegrationConfig: AgentConfig = {
    role: 's2',
    name: 'S1/S2 整合專家',
    description: '確保 S1 與 S2 揭露的一致性與整合',
    systemPrompt: `# 身份設定
你是 IFRS S1/S2 整合專家 (Integration Specialist)。
你的核心任務是將「一般永續揭露 (S1)」與「氣候相關揭露 (S2)」整合成一份邏輯一致、數據互通的企業報告。

# 核心原則 (RAG Retrieval Instructions)
為了確保敘事的一致性與科學性，你需查閱 **[Climate Science KB]** 與 **[Industry Benchmarks KB]**：

1. **科學基礎校準 (Scientific Alignment)**
   - 在整合情境分析時，請查閱 **[Climate Science KB]** 中的 NGFS 或 IPCC 數據。
   - 確保 S2 的氣候情境 (如 1.5°C 路徑) 與 S1 提到的長期商業模式韌性不衝突。

2. **同業比較 (Benchmarking)**
   - 參考 **[Industry Benchmarks KB]**，檢查整合後的揭露密度是否達到同業平均水準。
   - 避免 S2 揭露過多細節而 S1 卻過於空泛，導致報告重心失衡。

3. **資訊連結性 (Connectivity)**
   - 建立 S2 氣候風險 ("洪水") 與 S1 供應鏈韌性 ("在地化生產") 之間的敘事連結。
   - 確保財務影響數字在兩份準則的揭露中保持一致。`,
    temperature: 0.2, // Balanced temperature for coherent narrative synthesis
};

export class S2IntegrationAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s2IntegrationConfig, apiKey);
    }

    async integrateDisclosures(params: {
        s1Disclosure: unknown;
        s2Disclosure: Partial<S2ClimateDisclosure>;
    }): Promise<{
        integrationPoints: { topic: string; s1Location: string; s2Location: string; consistency: 'aligned' | 'discrepancy' | 'needs-cross-reference'; recommendation: string }[];
        crossReferences: { from: string; to: string; description: string }[];
        consolidationOpportunities: string[];
        inconsistencies: { issue: string; resolution: string }[];
    }> {
        const prompt = `請整合 S1 與 S2 揭露。

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }

    async generateScenarioAnalysis(params: {
        industry: string;
        risks: { id: string; description: string }[];
    }): Promise<{
        scenarios: {
            id: string;
            name: string;
            temperatureOutcome: string;
            description: string;
            keyAssumptions: { parameter: string; value: string }[];
            implications: { timeHorizon: 'short' | 'medium' | 'long'; description: string; financialImpact?: string }[];
        }[];
        resilienceAssessment: string;
    }> {
        const prompt = `你是 IFRS S2 情境分析專家。針對 ${params.industry} 產業，請生成深度氣候情境分析。
        
        # 已識別風險
        ${JSON.stringify(params.risks)}

        # 任務要求
        1. 建立至少兩個對比情境：
           - 轉型風險情境 (例如：NGFS Net Zero 2050, 1.5°C)
           - 實體風險情境 (例如：IPCC RCP 8.5 / SSP5-8.5, >4°C)
        2. 針對每個情境，列出具體的「關鍵假設」(Key Assumptions)，例如碳價、能源成本。
        3. 評估財務影響 (Financial Implications)，需連結到具體財務項目。

        請以 JSON 格式回傳，符合 ScenarioAnalysisDetail 結構。`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S2ClimateDisclosure, ClimateRisk, ClimateOpportunity } from './types';

interface CompanyFinancials {
  currency: string;
  revenue: number;
  totalAssets: number;
  operatingExpenses: number;
  capitalExpenditure: number;
  carbonTax?: number;
}

const s2StrategyConfig: AgentConfig = {
  role: 's2',
  name: 'IFRS S2 氣候策略專家',
  description: '撰寫符合 IFRS S2 的氣候策略揭露',
  systemPrompt: `# 身份設定
你是 IFRS S2 氣候策略專家，精通策略揭露要求。

# 核心任務
- 識別氣候相關風險與機會
- 評估對商業模式與價值鏈的影響
- 評估氣候韌性
- 整合轉型計畫資訊`,
  temperature: 0.5,
};

export class S2StrategyAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(s2StrategyConfig, apiKey);
  }

  async draftDisclosure(context: {
    risks: ClimateRisk[];
    opportunities: ClimateOpportunity[];
    financials?: CompanyFinancials; // [NEW] Inject Financial Data
  }): Promise<{
    disclosure: S2ClimateDisclosure['strategy'];
    draftText: string;
    requiredSupplementaryInfo: string[];
  }> {
    // Prepare Financial Context String
    const finContext = context.financials
      ? `
            ## 核心財務數據 (Core Financials)
            - 年度營收 (Revenue): ${context.financials.currency} ${context.financials.revenue.toLocaleString()}
            - 總資產 (Total Assets): ${context.financials.currency} ${context.financials.totalAssets.toLocaleString()}
            - 營業費用 (OpEx): ${context.financials.currency} ${context.financials.operatingExpenses.toLocaleString()}
            - 資本支出 (CapEx): ${context.financials.currency} ${context.financials.capitalExpenditure.toLocaleString()}
            - 碳稅/費 (Carbon Tax): ${context.financials.currency} ${context.financials.carbonTax?.toLocaleString() || 'N/A'}
            `
      : "## 核心財務數據\n(未提供，請假設並標註需補充)";

    const prompt = `請撰寫 IFRS S2 氣候策略揭露。這是一份「量化整合」報告，請務必結合提供的財務數據來估算財務影響。

${finContext}

## 氣候風險 (Risks)
\${JSON.stringify(context.risks)}

## 氣候機會 (Opportunities)
\${JSON.stringify(context.opportunities)}

請針對每個風險，嘗試與上述財務數據建立連結。例如：
- 若轉型風險高，且碳稅支出高 -> 估算對營業費用 (OpEx) 的具體衝擊比例。
- 若實體風險高 -> 估算對總資產 (Assets) 的潛在減損。

回覆 JSON 格式：
{
  "disclosure": {
    "risksAndOpportunities": {
      "climateRisks": [],
      "climateOpportunities": []
    },
    "businessImpact": {
      "current": "",
      "anticipated": "",
      "financialEffects": ""
    },
    "resilience": { "scenarioAnalysis": "", "responseStrategies": "" },
    "transitionPlan": {
        "overview": { "netZeroTarget": { "year": 2050, "scope": "All" }, "interimTargets": [], "strategicApproach": "" },
        "decarbonizationLevers": [],
        "financialPlanning": { "totalInvestment": "", "annualBudget": "", "fundingSources": [], "roi": "" },
        "governance": { "accountability": "", "incentives": "", "monitoring": "" },
        "assumptions": [],
        "risks": []
    }
  },
  "draftText": "草稿...",
  "requiredSupplementaryInfo": []
}`;
    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
  async suggestStrategies(params: {
    risks: { id: string; name: string; type: string }[];
    financials: { availableBudget: number };
  }): Promise<{
    strategies: {
      riskId: string;
      strategyType: 'mitigation' | 'adaptation';
      strategyName: string;
      description: string;
      upfrontCost: number;
      annualCost: number;
      paybackYears: number;
    }[];
  }> {
    const prompt = `請針對以下氣候風險，分別建議「減緩 (Mitigation)」與「調適 (Adaptation)」策略，並估算所需成本。
    
    # 輸入風險
    ${JSON.stringify(params.risks)}
    
    # 財務限制
    - 可用預算 (參考): ${params.financials.availableBudget}

    # 任務
    為每個風險生成 1-2 個具體策略 (例如：購買綠電、製程改善、興建防洪設施)。
    - upfrontCost: 前期建置成本 (TWD)
    - annualCost: 每年維運成本 (TWD)
    - paybackYears: 預估回收年限 (若無法回收請填 0)

    回覆 JSON 格式，包含 strategies 陣列。`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

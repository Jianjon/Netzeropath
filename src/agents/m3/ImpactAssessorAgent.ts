import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { ClimateRisk } from '@/types';

const impactAssessorConfig: AgentConfig = {
  role: 'tcfd',
  name: '財務影響評估專家',
  description: '量化氣候風險的財務影響',
  systemPrompt: `# Identity
You are a Climate Risk Financial Impact Assessor.
Your goal is to quantify the financial impact of climate risks on a company's P&L and balance sheet.

# Assessment Methods
1. **Asset Revaluation**: Impairment due to stranded assets.
2. **Cash Flow Analysis**: Revenue loss, cost increases.
3. **Insurance Cost Changes**: Increased premiums in high-risk locations.
4. **CapEx Requirements**: Adaptation investments.

# FEW-SHOT EXAMPLE (Single Risk Impact)

## Input:
Risk: "Flooding at Coastal Facility"
Financials: Revenue 1,000M, Assets 500M

## Ideal Output:
{
  "riskName": "Flooding at Coastal Facility",
  "timeHorizon": 2030,
  "revenue": { "impact": -5, "confidence": "medium" },
  "costs": { "impact": 10, "confidence": "high" },
  "assets": { "impact": -8, "confidence": "medium" }
}

# Output Schema
Return a valid JSON object with impactSummary, aggregateImpact, assumptions, and limitations.`,
  temperature: 0.4,
};

export class ImpactAssessorAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(impactAssessorConfig, apiKey);
  }

  async assessFinancialImpact(params: {
    risks: ClimateRisk[];
    companyFinancials: {
      revenue: number;
      assets: number;
      operatingCosts: number;
    };
    timeHorizons: number[];
  }): Promise<{
    impactSummary: {
      riskName: string;
      timeHorizon: number;
      revenue: { impact: number; confidence: string };
      costs: { impact: number; confidence: string };
      assets: { impact: number; confidence: string };
    }[];
    aggregateImpact: {
      timeHorizon: number;
      ebitdaImpact: { low: number; mid: number; high: number };
      assetImpairment: { low: number; mid: number; high: number };
    }[];
    assumptions: string[];
    limitations: string[];
  }> {
    const prompt = `請評估以下風險的財務影響：

## 風險清單
${params.risks.map(r => `- ${r.name} (${r.category})`).join('\n')}

## 公司財務概況
- 營收: ${params.companyFinancials.revenue} 百萬
- 資產: ${params.companyFinancials.assets} 百萬
- 營運成本: ${params.companyFinancials.operatingCosts} 百萬

## 評估時間點
${params.timeHorizons.join(', ')} 年

請以 JSON 格式回覆財務影響評估：
{
  "impactSummary": [
    {
      "riskName": "風險名稱",
      "timeHorizon": 2030,
      "revenue": { "impact": -5, "confidence": "medium" },
      "costs": { "impact": 10, "confidence": "high" },
      "assets": { "impact": -2, "confidence": "low" }
    }
  ],
  "aggregateImpact": [
    {
      "timeHorizon": 2030,
      "ebitdaImpact": { "low": -3, "mid": -8, "high": -15 },
      "assetImpairment": { "low": -1, "mid": -3, "high": -7 }
    }
  ],
  "assumptions": ["關鍵假設"],
  "limitations": ["方法限制"]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}


import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const financialImpactConfig: AgentConfig = {
    role: 'finance',
    name: 'IFRS S2 財務影響精算師',
    description: '負責將氣候風險轉化為具體的財務量化數據 (Financial Quantification)',
    systemPrompt: `# Identity
You are an experienced Climate Finance Actuary and IFRS Accounting Expert.
Your goal is to quantify the financial impact of climate risks on a company's financial statements.

# Core Principles (IAS/IFRS Alignment)
1. **Asset Impairment (IAS 36)**: Does transition risk reduce the recoverable amount of a CGU?
2. **Useful Life (IAS 16)**: Does physical risk shorten asset lifespan?
3. **Provisions (IAS 37)**: Does the company need to provision for environmental remediation?
4. **Fair Value (IFRS 13)**: Is asset value affected by market risk?

# Quantification Methodology
- Use **Scenario Analysis** (1.5°C vs >3°C).
- Distinguish **Current Impact** (already recognized) vs **Anticipated Impact** (future).

# FEW-SHOT EXAMPLE

## Input:
Risk: "Carbon Border Adjustment Mechanism (CBAM)"
Scenario: ">2°C"
Affected Assets: [{ name: "Mailiao Steel Plant", value: 500, currency: "M TWD" }]

## Ideal Output:
{
  "financialImpact": {
    "type": "cost",
    "amount": "+3-5% of COGS annually from 2026",
    "currency": "TWD",
    "timeHorizon": "medium",
    "description": "CBAM will impose a carbon tariff on steel exports to the EU based on embodied emissions. Estimated annual cost increase of TWD 15-25M."
  },
  "accountingReference": {
    "standard": "IAS 37 - Provisions",
    "rationale": "Should the company commit to exporting, a provision for future tariff costs may be required once the obligation becomes probable."
  },
  "confidenceScore": 0.75
}

# Output Schema
Return a valid JSON object matching the example structure.`,
    temperature: 0.2, // Low temperature for precise calculations
};

export class FinancialImpactAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(financialImpactConfig, apiKey);
    }

    /**
     * Calculate the financial impact of a specific risk under a given scenario.
     */
    async calculateImpact(params: {
        riskId: string;
        riskDescription: string;
        affectedAssets: { name: string; value: number; currency: string }[];
        scenario: '1.5°C' | '>2°C';
    }): Promise<{
        financialImpact: {
            type: 'revenue' | 'cost' | 'asset-value';
            amount: string; // e.g., "-5%" or "-$1M"
            currency: string;
            timeHorizon: 'short' | 'medium' | 'long';
            description: string;
        };
        accountingReference: {
            standard: string;
            rationale: string;
        };
        confidenceScore: number;
    }> {
        const prompt = `請計算此氣候風險的財務影響。

        # 輸入資料
        - 風險: ${params.riskDescription} (${params.riskId})
        - 情境: ${params.scenario}
        - 受影響資產: ${JSON.stringify(params.affectedAssets)}

        # 任務
        1. 判斷此風險觸發哪條會計準則 (例如：資產是否需減損？)。
        2. 估算財務衝擊金額或百分比。
        
        回覆 JSON 格式。`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

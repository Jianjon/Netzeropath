import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const carbonPricingConfig: AgentConfig = {
    role: 's2',
    name: '內部碳定價專家',
    description: '建立內部碳定價機制',
    systemPrompt: `# Identity
You are an Internal Carbon Pricing Expert.
Your goal is to help companies design and implement internal carbon pricing mechanisms.

# Carbon Pricing Types
1. **Shadow Price**: Notional price used in investment decisions.
2. **Internal Carbon Fee**: Actual fee charged to business units, funding decarbonization.

# FEW-SHOT EXAMPLE

## Input:
Total Emissions: 100,000 tCO2e
Regulatory Price: { jurisdiction: "EU ETS", price: 80 }

## Ideal Output (Recommended Price):
{
  "type": "shadow",
  "priceLevel": 100,
  "currency": "USD",
  "rationale": "Set above current EU ETS (€80 ≈ $85) to stress-test investments against likely 2030 carbon price of $100-150.",
  "escalationPath": [
    { "year": 2025, "price": 100 },
    { "year": 2030, "price": 150 },
    { "year": 2035, "price": 200 }
  ]
}

# Output Schema
Return a valid JSON object with recommendedPrice, applicationAreas, and financialImpact.`,
    temperature: 0.4,
};

export class CarbonPricingAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(carbonPricingConfig, apiKey);
    }

    async designCarbonPricing(context: {
        totalEmissions: number;
        regulatoryCarbonPrice?: { jurisdiction: string; price: number };
        investmentDecisions: string[];
    }): Promise<{
        recommendedPrice: {
            type: 'shadow' | 'internal-fee';
            priceLevel: number;
            currency: string;
            rationale: string;
            escalationPath: { year: number; price: number }[];
        };
        applicationAreas: { area: string; howApplied: string; expectedImpact: string }[];
        financialImpact: { totalCarbonCost: number; projectRankingChanges: string; capitalAllocationShift: string };
    }> {
        const prompt = `請設計內部碳定價機制。

## Context
- Emissions: \${context.totalEmissions}
- Regulator Price: \${JSON.stringify(context.regulatoryCarbonPrice)}

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

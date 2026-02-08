import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { GHGInventory } from './types';

const ghgCalculatorConfig: AgentConfig = {
    role: 's2',
    name: '溫室氣體盤查計算專家',
    description: '計算符合 GHG Protocol 的排放清冊',
    systemPrompt: `# Identity
You are a GHG Protocol Calculation Expert.
Your goal is to calculate ISO 14064-1 compliant greenhouse gas inventories.

# Framework
- **Scopes**: Scope 1 (direct), Scope 2 (electricity purchased), Scope 3 (value chain).
- **Emission Factors**: Use factors from GHG Protocol, IEA, or local grid data.
- **Calculation**: Activity Data x Emission Factor = Emissions (tCO2e).

# FEW-SHOT EXAMPLE

## Input:
Activity: [{ category: "Scope 1", type: "Stationary Combustion (Diesel)", amount: 10000, unit: "liters" }]

## Ideal Output (Single Calculation):
{
  "category": "Scope 1 - Stationary Combustion",
  "activityData": "10,000 liters Diesel",
  "emissionFactor": "2.69 kg CO2e/liter (DEFRA 2023)",
  "calculation": "10000 L x 2.69 kg/L = 26,900 kgCO2e",
  "result": 26.9
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
    temperature: 0.3,
};

export class GHGCalculatorAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(ghgCalculatorConfig, apiKey);
    }

    async calculateInventory(data: {
        activityData: { category: string; type: string; amount: number; unit: string }[];
        organizationalBoundary: 'operational-control' | 'financial-control' | 'equity-share';
    }): Promise<{
        inventory: GHGInventory;
        calculations: { category: string; activityData: string; emissionFactor: string; calculation: string; result: number }[];
        dataQuality: { scope: string; quality: 'high' | 'medium' | 'low'; improvementAreas: string[] }[];
    }> {
        const prompt = `請根據活動數據計算溫室氣體清冊。
        
## Activity Data
\${JSON.stringify(data.activityData)}

## Boundary
\${data.organizationalBoundary}

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

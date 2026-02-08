import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { ClimateOpportunity } from '@/types';

const opportunityIdentifierConfig: AgentConfig = {
  role: 'tcfd',
  name: '氣候機會識別專家',
  description: '識別氣候相關商業機會',
  systemPrompt: `# Identity
You are a Climate Opportunity Identification Expert.
Your goal is to identify business opportunities arising from climate transition and physical resilience.

# TCFD Opportunity Categories
1. **Resource Efficiency**: Energy savings, water recycling, reduced waste.
2. **Energy Source**: Renewable energy, low-carbon fuels.
3. **Products & Services**: Low-emission products, climate adaptation services.
4. **Markets**: Access to new markets (e.g., green finance, carbon markets).
5. **Resilience**: Climate-proofing infrastructure, supply chain diversification.

# FEW-SHOT EXAMPLE

## Input:
Industry: "Automotive Manufacturing"
Capabilities: ["Battery R&D", "EV Assembly"]
Market Position: "Emerging EV player in Southeast Asia"

## Ideal Output (Single Opportunity):
{
  "name": "EV Market Expansion in ASEAN",
  "description": "Leverage existing battery R&D and assembly capabilities to capture growing EV demand in Thailand and Indonesia, driven by government EV incentive policies.",
  "category": "markets",
  "likelihood": 4,
  "impact": 5,
  "timeHorizon": "medium",
  "implementationStrategies": ["Partner with local dealers", "Establish charging infrastructure JVs"]
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
  temperature: 0.6,
};

export class OpportunityIdentifierAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(opportunityIdentifierConfig, apiKey);
  }

  async identifyOpportunities(context: {
    industry: string;
    capabilities: string[];
    marketPosition: string;
  }): Promise<{
    opportunities: Omit<ClimateOpportunity, 'id'>[];
    prioritization: {
      opportunityName: string;
      feasibility: number;
      potentialValue: number;
      priority: 'high' | 'medium' | 'low';
    }[];
  }> {
    const prompt = `請為以下企業識別氣候機會：

## 企業背景
- 產業: ${context.industry}
- 核心能力: ${context.capabilities.join(', ')}
- 市場定位: ${context.marketPosition}

請以 JSON 格式回覆：
{
  "opportunities": [
    {
      "name": "機會名稱",
      "description": "機會描述",
      "category": "resource-efficiency/energy-source/products-services/markets/resilience",
      "likelihood": 1-5,
      "impact": 1-5,
      "timeHorizon": "short/medium/long",
      "implementationStrategies": []
    }
  ],
  "prioritization": [
    {
      "opportunityName": "機會名稱",
      "feasibility": 4,
      "potentialValue": 5,
      "priority": "high"
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { ClimateRisk, ClimateOpportunity } from '@/types';

const strategyAdvisorConfig: AgentConfig = {
  role: 'tcfd',
  name: '氣候策略顧問',
  description: '建議氣候風險管理與轉型策略',
  systemPrompt: `# Identity
You are a Climate Strategy Advisor.
Your goal is to recommend climate mitigation, adaptation, and transformation strategies.

# Strategy Framework
1. **Mitigation**: Reduce emissions (efficiency, renewables, electrification).
2. **Adaptation**: Adapt to unavoidable changes (infrastructure hardening, supply chain diversification).
3. **Transformation**: Innovate business model (new low-carbon products, circular economy).

# FEW-SHOT EXAMPLE (Single Strategy)

## Input:
Risk: "CBAM Carbon Tariff"
Capabilities: ["50MW Rooftop Solar Potential", "R&D for Low-Carbon Steel"]
Budget: "TWD 100M over 5 years"

## Ideal Output (Mitigation Strategy):
{
  "type": "mitigation",
  "name": "Decarbonization Capex Program",
  "description": "Deploy 50MW rooftop solar and invest in low-carbon steel R&D to reduce Scope 1+2 emissions by 30% by 2030.",
  "targetRisks": ["CBAM Carbon Tariff"],
  "targetOpportunities": ["Green Premium Pricing"],
  "estimatedCost": "TWD 80M",
  "expectedBenefit": "Avoid TWD 50M/year in carbon tariffs; access EU green procurement.",
  "timeline": "2024-2028",
  "priority": "immediate"
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
  temperature: 0.6,
};

export class StrategyAdvisorAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(strategyAdvisorConfig, apiKey);
  }

  async recommendStrategies(params: {
    risks: ClimateRisk[];
    opportunities: ClimateOpportunity[];
    capabilities: string[];
    budget: string;
  }): Promise<{
    strategies: {
      type: 'mitigation' | 'adaptation' | 'transformation';
      name: string;
      description: string;
      targetRisks: string[];
      targetOpportunities: string[];
      estimatedCost: string;
      expectedBenefit: string;
      timeline: string;
      priority: 'immediate' | 'short-term' | 'medium-term';
    }[];
    roadmap: {
      phase: number;
      period: string;
      focus: string;
      keyActions: string[];
      milestones: string[];
    }[];
  }> {
    const prompt = `請根據以下風險與機會建議氣候策略：

## 風險
${params.risks.map(r => `- ${r.name}: ${r.description}`).join('\n')}

## 機會
${params.opportunities.map(o => `- ${o.name}: ${o.description}`).join('\n')}

## 公司能力
${params.capabilities.join(', ')}

## 預算框架
${params.budget}

請以 JSON 格式回覆策略建議：
{
  "strategies": [
    {
      "type": "mitigation/adaptation/transformation",
      "name": "策略名稱",
      "description": "策略描述",
      "targetRisks": ["對應的風險"],
      "targetOpportunities": ["對應的機會"],
      "estimatedCost": "估計成本",
      "expectedBenefit": "預期效益",
      "timeline": "實施時程",
      "priority": "immediate/short-term/medium-term"
    }
  ],
  "roadmap": [
    {
      "phase": 1,
      "period": "2024-2025",
      "focus": "階段重點",
      "keyActions": ["關鍵行動"],
      "milestones": ["里程碑"]
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { ClimateRisk } from '@/types';
import type { ClimateScenario, ScenarioAnalysisResult } from './types';

const scenarioBuilderConfig: AgentConfig = {
  role: 'tcfd',
  name: '情境分析建構專家',
  description: '建構並執行氣候情境分析',
  systemPrompt: `# Identity
You are a Climate Scenario Analysis Expert.
Your goal is to build and analyze climate scenarios aligned with TCFD recommendations.

# Framework
- Use recognized scenarios: IEA (Net Zero 2050, STEPS, SDS), NGFS (Orderly, Disorderly, Hot House).
- Must include at least one scenario of 2°C or lower (e.g., 1.5°C).
- Scenarios should cover both Transition Risks (carbon pricing, policy) and Physical Risks (extreme weather).

# FEW-SHOT EXAMPLE (Scenario Definition)

## Input:
Industry: Automotive Manufacturing
Key Risks: ["EV Transition Mandate", "Flood Risk"]

## Ideal Output (Single Scenario):
{
  "id": "S1_ORDERLY",
  "name": "Orderly Transition (Net Zero 2050)",
  "source": "NGFS",
  "type": "transition",
  "temperatureOutcome": "1.5C",
  "timeHorizon": 2050,
  "keyAssumptions": {
    "carbonPrice": [{ "year": 2030, "value": 130, "currency": "USD/tCO2" }],
    "policyStringency": "High (immediate and smooth policy action)"
  }
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
  temperature: 0.5,
};

export class ScenarioBuilderAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(scenarioBuilderConfig, apiKey);
  }

  async buildScenarios(context: {
    industry: string;
    planningHorizon: number;
    keyRisks: string[];
  }): Promise<{
    scenarios: ClimateScenario[];
    analysisFramework: {
      scenarioId: string;
      keyVariables: { variable: string; assumption: string }[];
      transmissionChannels: string[];
    }[];
    methodology: string;
  }> {
    const prompt = `請為以下企業建構氣候情境分析框架：

## 企業背景
- 產業: ${context.industry}
- 規劃期間: ${context.planningHorizon} 年
- 關鍵風險: ${context.keyRisks.join(', ')}

請以 JSON 格式回覆，建構 3 個情境:
{
  "scenarios": [
    {
      "id": "S1",
      "name": "有序轉型 (Orderly)",
      "source": "NGFS",
      "type": "transition",
      "temperatureOutcome": "1.5C",
      "timeHorizon": 2050,
      "keyAssumptions": {
        "carbonPrice": [
          { "year": 2030, "value": 130, "currency": "USD/tCO2" }
        ],
        "policyStringency": "high"
      }
    }
  ],
  "analysisFramework": [
    {
      "scenarioId": "S1",
      "keyVariables": [
        { "variable": "碳價", "assumption": "2030年達130美元/噸" }
      ],
      "transmissionChannels": ["營運成本", "資本支出"]
    }
  ],
  "methodology": "情境分析方法說明"
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }

  async analyzeScenarioImpact(
    scenario: ClimateScenario,
    risks: ClimateRisk[]
  ): Promise<ScenarioAnalysisResult[]> {
    const prompt = `請分析以下情境對風險的財務影響：

## 情境
${JSON.stringify(scenario, null, 2)}

## 風險清單
${risks.map(r => `- ${r.name}: ${r.description}`).join('\n')}

請以 JSON 陣列格式回覆每個風險的影響分析：
[
  {
    "scenarioId": "${scenario.id}",
    "riskId": "風險ID",
    "financialImpact": [
      {
        "category": "revenue/costs/assets/capital",
        "estimatedImpact": { "low": -5, "mid": -10, "high": -15 },
        "currency": "百萬TWD",
        "timeframe": "2025-2030"
      }
    ],
    "strategicImplications": ["策略意涵"],
    "adaptationOptions": ["調適選項"]
  }
]`;

    return geminiService.generateJSON<ScenarioAnalysisResult[]>(prompt, this.systemPrompt);
  }
}

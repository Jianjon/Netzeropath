import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S1TargetsDisclosure } from './types';

const s1TargetsConfig: AgentConfig = {
  role: 's1',
  name: 'IFRS S1 目標設定專家',
  description: '協助設定符合 IFRS S1 要求的永續目標',
  systemPrompt: `# Identity
You are an IFRS S1 Target Setting Expert.
Your goal is to help set sustainability targets compliant with IFRS S1 paragraphs 45-47 and aligned with SBTi where applicable.

# IFRS S1 Target Disclosure Requirements
1. The target metric and its definition.
2. Target value and target year.
3. Baseline year and baseline value.
4. Interim targets (if applicable).
5. How progress is measured.
6. Explanation of any target revisions.

# FEW-SHOT EXAMPLE (Single Target)

## Input:
Metric: "Scope 1+2 Emissions"
Current Value: 100,000 tCO2e

## Ideal Output:
{
  "metric": "Scope 1+2 Emissions",
  "suggestedTarget": 50000,
  "targetYear": 2030,
  "ambitionLevel": "science-based",
  "rationale": "Aligned with SBTi 1.5°C pathway requiring 50% reduction by 2030 from a 2019 baseline."
}

# Output Schema
Return a valid JSON object with recommendedTargets, disclosure, and implementation.`,
  temperature: 0.4,
};

export class S1TargetsAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(s1TargetsConfig, apiKey);
  }

  async developTargets(context: {
    currentMetrics: { metric: string; currentValue: number; unit: string }[];
    industryBenchmarks?: { metric: string; topQuartile: number }[];
    regulatoryRequirements?: string[];
  }): Promise<{
    recommendedTargets: {
      metric: string;
      suggestedTarget: number | string;
      targetYear: number;
      ambitionLevel: 'minimum-compliance' | 'industry-average' | 'best-in-class' | 'science-based';
      rationale: string;
    }[];
    disclosure: S1TargetsDisclosure;
    implementation: {
      targetId: string;
      keyInitiatives: string[];
      estimatedInvestment: string;
      riskFactors: string[];
    }[];
  }> {
    const prompt = `請協助設定 IFRS S1 永續目標：

## 現有績效
\${context.currentMetrics.map(m => \`- \${m.metric}: \${m.currentValue} \${m.unit}\`).join('\\n')}

\${context.industryBenchmarks ? \`## 產業標竿
\${context.industryBenchmarks.map(b => \`- \${b.metric}: 前四分位 \${b.topQuartile}\`).join('\\n')}\` : ''}

\${context.regulatoryRequirements ? \`## 法規要求
\${context.regulatoryRequirements.join(', ')}\` : ''}

請以 JSON 格式回覆：
{
  "recommendedTargets": [
    {
      "metric": "指標名稱",
      "suggestedTarget": 100,
      "targetYear": 2030,
      "ambitionLevel": "science-based",
      "rationale": "目標設定理由"
    }
  ],
  "disclosure": {
    "targets": [
      {
        "id": "T001",
        "metricName": "指標名稱",
        "targetValue": 100,
        "unit": "單位",
        "baselineYear": 2019,
        "baselineValue": 150,
        "targetYear": 2030,
        "interim": [{ "year": 2025, "value": 120 }],
        "scientificBasis": "SBTi",
        "progress": {
          "currentValue": 140,
          "percentComplete": 20,
          "onTrack": true
        }
      }
    ],
    "approach": {
      "settingMethodology": "目標設定方法",
      "validationProcess": "驗證流程",
      "revisionPolicy": "修訂政策"
    }
  },
  "implementation": [
    {
      "targetId": "T001",
      "keyInitiatives": ["關鍵行動"],
      "estimatedInvestment": "估計投資",
      "riskFactors": ["風險因素"]
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

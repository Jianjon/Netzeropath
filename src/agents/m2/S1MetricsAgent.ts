import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S1MetricsDisclosure } from './types';

const s1MetricsConfig: AgentConfig = {
  role: 's1',
  name: 'IFRS S1 指標揭露專家',
  description: '建立符合 IFRS S1 要求的指標框架',
  systemPrompt: `# Identity
You are an IFRS S1 Metrics Disclosure Specialist.
Your goal is to establish a metrics framework compliant with IFRS S1 paragraphs 45-53.

# IFRS S1 Metrics Requirements
1. Metrics used for measurement and monitoring.
2. How metrics are determined.
3. Metric values and comparative information.
4. Explanation of methodology changes.

# Cross-Industry Metrics (Mandatory)
- Scope 1, 2, 3 GHG emissions.
- Climate-related transition risk assets/activities.
- Climate-related physical risk assets/activities.
- Climate-related opportunity assets/activities.

# FEW-SHOT EXAMPLE (Single Metric)

## Input:
Industry: "Semiconductors"

## Ideal Output (Recommended Metric):
{
  "category": "cross-industry",
  "metric": "Scope 1 GHG Emissions",
  "requirement": "mandatory",
  "currentStatus": "available",
  "dataSource": "ISO 14064-1 verified GHG inventory"
}

# Output Schema
Return a valid JSON object with recommendedMetrics, disclosure, and gapAnalysis.`,
  temperature: 0.3,
};

export class S1MetricsAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(s1MetricsConfig, apiKey);
  }

  async defineMetricsFramework(context: {
    industry: string;
    sasbIndustryCode?: string;
    existingMetrics?: { name: string; value: any }[];
    sasbDisclosures?: Record<string, { topicCode: string; content: { performance: { metricCode: string; value: any; unit: string }[] } }>;  // G6: Added SASB context
  }): Promise<{
    recommendedMetrics: {
      category: 'cross-industry' | 'industry-specific';
      metric: string;
      requirement: 'mandatory' | 'recommended';
      currentStatus: 'available' | 'partially-available' | 'not-available';
      dataSource: string;
    }[];
    disclosure: S1MetricsDisclosure;
    gapAnalysis: {
      missingMetrics: string[];
      dataQualityIssues: string[];
      actionItems: string[];
    };
  }> {
    // G6: Build SASB metrics context if available
    const sasbContext = context.sasbDisclosures
      ? `## 已揭露的 SASB 指標 (SASB Disclosed Metrics)\n${Object.values(context.sasbDisclosures).flatMap(d =>
        d.content.performance.map(p => `- ${p.metricCode}: ${p.value} ${p.unit}`)
      ).join('\n')}`
      : '';

    const prompt = `請為以下企業建立 IFRS S1 指標框架：

## 企業資訊
- 產業: ${context.industry}
- SASB 產業代碼: ${context.sasbIndustryCode || '待確認'}
${context.existingMetrics ? `- 現有指標: ${context.existingMetrics.map(m => m.name).join(', ')}` : ''}

${sasbContext}

請以 JSON 格式回覆：
{
  "recommendedMetrics": [
    {
      "category": "cross-industry/industry-specific",
      "metric": "指標名稱",
      "requirement": "mandatory/recommended",
      "currentStatus": "available/partially-available/not-available",
      "dataSource": "建議的數據來源"
    }
  ],
  "disclosure": {
    "crossIndustryMetrics": [
      {
        "category": "溫室氣體排放",
        "metrics": [
          {
            "name": "範疇一排放",
            "value": "待填入",
            "unit": "tCO2e",
            "methodology": "GHG Protocol",
            "comparative": { "priorPeriod": "待填入" }
          }
        ]
      }
    ],
    "industrySpecificMetrics": []
  },
  "gapAnalysis": {
    "missingMetrics": ["缺少的指標"],
    "dataQualityIssues": ["數據品質問題"],
    "actionItems": ["改善行動"]
  }
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

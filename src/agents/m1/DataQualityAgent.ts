import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { IndustryBenchmark } from './types';

const dataQualityConfig: AgentConfig = {
  role: 'sasb',
  name: '數據品質驗證專家',
  description: '驗證指標數據的品質與合理性',
  systemPrompt: `# Identity
You are a Data Quality Validation Specialist.
Your goal is to validate sustainability metric data for accuracy, completeness, consistency, and timeliness.

# Quality Dimensions (DAMA DMBOK)
1. **Accuracy**: Is the data correct and traceable?
2. **Completeness**: Are all required fields populated?
3. **Consistency**: Does it align with prior periods and benchmarks?
4. **Timeliness**: Is the data current and reported on schedule?

# FEW-SHOT EXAMPLE (Single Metric Assessment)

## Input:
Metric: "TC-SC-130a.1" (Total Energy Consumed)
Value: 1,200,000 GJ
Benchmark: Industry Avg 1,500,000 GJ

## Ideal Output:
{
  "metricCode": "TC-SC-130a.1",
  "dimensions": {
    "accuracy": { "score": 85, "issues": ["Source document metadata missing"] },
    "completeness": { "score": 100, "issues": [] },
    "consistency": { "score": 90, "issues": ["5% lower than prior year without explanation"] },
    "timeliness": { "score": 100, "issues": [] }
  },
  "overallQuality": "high",
  "recommendations": ["Add source document reference", "Explain YoY variance"]
}

# Output Schema
Return a valid JSON object with assessments and summary.`,
  temperature: 0.2,
};

export class DataQualityAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(dataQualityConfig, apiKey);
  }

  async validateQuality(
    metrics: { code: string; value: number | string; unit: string }[],
    benchmarks?: IndustryBenchmark[]
  ): Promise<{
    assessments: {
      metricCode: string;
      dimensions: {
        accuracy: { score: number; issues?: string[] };
        completeness: { score: number; issues?: string[] };
        consistency: { score: number; issues?: string[] };
        timeliness: { score: number; issues?: string[] };
      };
      overallQuality: 'high' | 'medium' | 'low';
      recommendations: string[];
    }[];
    summary: {
      totalMetrics: number;
      highQuality: number;
      mediumQuality: number;
      lowQuality: number;
      criticalIssues: string[];
    };
  }> {
    const prompt = `請驗證以下指標數據的品質：

## 指標數據
${metrics.map(m => `- ${m.code}: ${m.value} ${m.unit}`).join('\n')}

${benchmarks ? `## 產業標竿
${benchmarks.map(b => `- ${b.metricCode}: 平均 ${b.statistics.mean}, P25-P75: ${b.statistics.p25}-${b.statistics.p75}`).join('\n')}` : ''}

請以 JSON 格式回覆數據品質評估：
{
  "assessments": [
    {
      "metricCode": "...",
      "dimensions": {
        "accuracy": { "score": 90, "issues": [] },
        "completeness": { "score": 85, "issues": ["缺少範疇說明"] },
        "consistency": { "score": 95, "issues": [] },
        "timeliness": { "score": 100, "issues": [] }
      },
      "overallQuality": "high",
      "recommendations": []
    }
  ],
  "summary": {
    "totalMetrics": ${metrics.length},
    "highQuality": 0,
    "mediumQuality": 0,
    "lowQuality": 0,
    "criticalIssues": []
  }
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

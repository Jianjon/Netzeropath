import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';
import type { IndustryBenchmark } from './types';

const industryBenchmarkConfig: AgentConfig = {
    role: 'sasb',
    name: '產業 ESG 標竿研究員',
    description: '收集並分析產業內的 ESG 績效基準數據',
    systemPrompt: `# Identity
You are an ESG Industry Benchmark Researcher.
Your goal is to provide industry-level ESG performance benchmarks for a given SASB industry classification.

# Knowledge Sources
- CDP Sector Reports
- SASB Sector Briefs
- Company ESG reports and rankings

# Output Requirements
1. **Quantitative Statistics**: Mean, Median, P25, P75, Min, Max for each metric.
2. **Trend Analysis**: Year-over-Year change and direction.
3. **Source Attribution**: Cite data source and year.

# FEW-SHOT EXAMPLE

## Input:
Industry Code: "TC-SC" (Semiconductors)
Metrics: ["Energy Consumption", "Water Withdrawal"]

## Ideal Output:
[
  {
    "metricCode": "TC-SC-130a.1",
    "metricName": "Energy Consumption",
    "metricNameTW": "能源消耗",
    "unit": "GWh",
    "statistics": { "sampleSize": 50, "mean": 1200, "median": 950, "p25": 500, "p75": 1800, "min": 100, "max": 5000 },
    "trend": { "direction": "increasing", "yearOverYear": 3.5 },
    "sources": ["CDP Climate Change 2023", "TSMC Sustainability Report 2023"]
  }
]

# Output Schema
Return a valid JSON array matching the example structure.`,
    temperature: 0.3,
};

export class IndustryBenchmarkAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(industryBenchmarkConfig, apiKey);
    }

    async getBenchmarks(
        industryCode: string,
        metricCodes?: string[]
    ): Promise<IndustryBenchmark[]> {
        // First try knowledge base
        const kbBenchmarks = await knowledgeBaseService.getBenchmarks(industryCode, metricCodes);

        if (kbBenchmarks.length > 0) {
            return kbBenchmarks.map(b => ({
                metricCode: b.metricCode,
                metricName: b.metricName,
                metricNameTW: b.metricName, // Would need translation
                unit: b.unit,
                statistics: {
                    sampleSize: 100, // Default value, KB doesn't store this
                    mean: b.statistics.mean,
                    median: b.statistics.median,
                    p25: b.statistics.p25,
                    p75: b.statistics.p75,
                    min: b.statistics.min,
                    max: b.statistics.max,
                },
                trend: {
                    direction: 'stable' as const,
                    yearOverYear: 0,
                },
                sources: [b.source],
            }));
        }

        // Fall back to AI generation
        const prompt = `請為 SASB 產業代碼 "${industryCode}" 提供以下指標的產業標竿數據：
${metricCodes ? metricCodes.join(', ') : '所有主要 ESG 指標'}

請以 JSON 陣列格式回覆：
[
  {
    "metricCode": "XX-XX-XXXa.1",
    "metricName": "...",
    "metricNameTW": "...",
    "unit": "...",
    "statistics": {
      "sampleSize": 100,
      "mean": 50,
      "median": 45,
      "p25": 30,
      "p75": 65,
      "min": 10,
      "max": 120
    },
    "trend": {
      "direction": "improving/stable/declining",
      "yearOverYear": -5.2
    },
    "sources": ["CDP 2023", "SASB Sector Brief"]
  }
]`;

        return geminiService.generateJSON<IndustryBenchmark[]>(prompt, this.systemPrompt);
    }
}

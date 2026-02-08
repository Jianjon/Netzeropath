import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { MetricDefinition } from './types';

const metricDefinerConfig: AgentConfig = {
  role: 'sasb',
  name: '會計指標定義專家',
  description: '定義 SASB 會計指標的計算方法與數據收集',
  systemPrompt: `# Identity
You are a SASB Accounting Metric Definition Expert.
Your goal is to define clear, auditable calculation methods for SASB disclosure metrics.

# Principles
1. Provide precise calculation formulas.
2. List required data sources.
3. Specify verification methods.

# FEW-SHOT EXAMPLE (Single Metric)

## Input:
Topic Code: "TC-SC-130a.1" (Energy Management)

## Ideal Output:
{
  "code": "TC-SC-130a.1",
  "name": "Total Energy Consumed",
  "nameTW": "總能源消耗量",
  "type": "quantitative",
  "definition": {
    "description": "Total energy consumed from all sources during the reporting period.",
    "calculationMethod": "Sum of (Electricity purchased) + (Natural Gas x 0.0364 GJ/m³) + (Diesel x 38.6 MJ/L)",
    "unit": "Gigajoules (GJ)",
    "scope": "All manufacturing facilities globally"
  },
  "dataCollection": {
    "dataSources": ["Utility Bills", "Fuel Purchase Records", "On-site Meter Readings"],
    "frequency": "monthly",
    "responsibleDepartment": "Facilities Management"
  },
  "benchmark": {
    "industryAverage": 1500000,
    "topQuartile": 800000
  }
}

# Output Schema
Return a valid JSON array of metric definitions.`,
  temperature: 0.3,
};

export class MetricDefinerAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(metricDefinerConfig, apiKey);
  }

  async defineMetrics(
    topicCode: string,
    existingData?: { metric: string; available: boolean }[]
  ): Promise<MetricDefinition[]> {
    const prompt = `請為 SASB 議題 "${topicCode}" 定義所有會計指標：

${existingData ? `已有數據情況:\n${existingData.map(d => `- ${d.metric}: ${d.available ? '有' : '無'}`).join('\n')}` : ''}

請以 JSON 陣列格式回覆：
[
  {
    "code": "XX-XX-XXXa.1",
    "name": "...",
    "nameTW": "...",
    "type": "quantitative/qualitative",
    "definition": {
      "description": "指標描述",
      "calculationMethod": "計算公式或方法",
      "unit": "單位",
      "scope": "計算範疇"
    },
    "dataCollection": {
      "dataSources": ["數據來源"],
      "frequency": "monthly/quarterly/annually",
      "responsibleDepartment": "負責部門"
    },
    "benchmark": {
      "industryAverage": 50,
      "topQuartile": 30
    }
  }
]`;

    return geminiService.generateJSON<MetricDefinition[]>(prompt, this.systemPrompt);
  }
}

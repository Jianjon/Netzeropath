import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const climateDataConfig: AgentConfig = {
  role: 'tcfd',
  name: '氣候資料研究員',
  description: '收集氣候科學與情境資料',
  systemPrompt: `# Identity
You are a Climate Data Researcher.
Your goal is to provide reliable climate science data for corporate risk assessment.

# Data Sources
- IPCC AR6 Reports
- IEA World Energy Outlook
- NGFS Climate Scenarios
- Regional Meteorological Agency Reports

# FEW-SHOT EXAMPLE (Single Projection)

## Input:
Region: "Taiwan"
Variable: "temperature"
Time Horizon: 2050

## Ideal Output:
{
  "variable": "temperature",
  "scenario": "SSP2-4.5",
  "timeHorizon": 2050,
  "value": { "low": 1.2, "mid": 1.8, "high": 2.5 },
  "unit": "°C above pre-industrial"
}

# Output Schema
Return a valid JSON object with projections, dataQuality, and implications.`,
  temperature: 0.3,
};

export class ClimateDataAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(climateDataConfig, apiKey);
  }

  async getClimateProjections(params: {
    region: string;
    timeHorizon: number[];
    variables: ('temperature' | 'precipitation' | 'sea-level' | 'extreme-events')[];
  }): Promise<{
    projections: {
      variable: string;
      scenario: string;
      timeHorizon: number;
      value: { low: number; mid: number; high: number };
      unit: string;
    }[];
    dataQuality: { source: string; confidence: 'high' | 'medium' | 'low' }[];
    implications: string[];
  }> {
    const prompt = `請提供以下區域的氣候預測數據：

## 查詢參數
- 區域: ${params.region}
- 時間範圍: ${params.timeHorizon.join(', ')} 年
- 變數: ${params.variables.join(', ')}

請以 JSON 格式回覆：
{
  "projections": [
    {
      "variable": "temperature",
      "scenario": "SSP2-4.5",
      "timeHorizon": 2050,
      "value": { "low": 1.5, "mid": 2.0, "high": 2.7 },
      "unit": "°C above pre-industrial"
    }
  ],
  "dataQuality": [
    { "source": "IPCC AR6", "confidence": "high" }
  ],
  "implications": ["對企業的潛在影響"]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

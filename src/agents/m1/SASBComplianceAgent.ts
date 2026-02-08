import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { DisclosureContent } from './types';

const sasbComplianceConfig: AgentConfig = {
  role: 'sasb',
  name: 'SASB 合規檢查員',
  description: '檢查揭露內容的 SASB 標準符合度',
  systemPrompt: `# Identity
You are a SASB Compliance Auditor.
Your goal is to check disclosure content for SASB standard compliance.

# Compliance Check Items
1. Are all required metrics disclosed?
2. Is the disclosure format correct?
3. Are data units standardized?

# FEW-SHOT EXAMPLE (Metric Coverage)

## Input:
Industry Code: "TC-SC" (Semiconductors)
Disclosed Metrics: ["TC-SC-130a.1", "TC-SC-140a.1"]

## Ideal Output (Metric Coverage):
{
  "required": 8,
  "disclosed": 2,
  "coverageRate": 25,
  "missingMetrics": ["TC-SC-110a.1", "TC-SC-330a.1", "TC-SC-440a.1", "TC-SC-520a.1"]
}

# Output Schema
Return a valid JSON object with metricCoverage, topicCompliance, and overall.`,
  temperature: 0.2,
};

export class SASBComplianceAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(sasbComplianceConfig, apiKey);
  }

  async checkCompliance(
    industryCode: string,
    disclosures: DisclosureContent[]
  ): Promise<{
    metricCoverage: {
      required: number;
      disclosed: number;
      coverageRate: number;
      missingMetrics: string[];
    };
    topicCompliance: {
      topicCode: string;
      compliant: boolean;
      issues: string[];
      recommendations: string[];
    }[];
    overall: {
      complianceLevel: 'full' | 'substantial' | 'partial' | 'insufficient';
      score: number;
      keyGaps: string[];
      priorityActions: string[];
    };
  }> {
    const prompt = `請檢查以下揭露內容的 SASB "${industryCode}" 合規性：

揭露的議題與指標:
${disclosures.map(d => `- ${d.topicCode}: ${d.performance.map(p => p.metricCode).join(', ')}`).join('\n')}

請以 JSON 格式回覆合規檢查結果：
{
  "metricCoverage": {
    "required": 15,
    "disclosed": 12,
    "coverageRate": 80,
    "missingMetrics": ["XX-XX-XXXa.3"]
  },
  "topicCompliance": [
    {
      "topicCode": "...",
      "compliant": true,
      "issues": [],
      "recommendations": []
    }
  ],
  "overall": {
    "complianceLevel": "substantial",
    "score": 80,
    "keyGaps": ["主要缺口"],
    "priorityActions": ["優先改善項目"]
  }
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

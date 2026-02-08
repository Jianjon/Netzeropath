import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { AgentContext, AgentResponse } from '@/types';
import type { TCFDDisclosure } from './types';

const qualityAssuranceConfig: AgentConfig = {
    role: 'tcfd',
    name: '品質保證專家',
    description: '確保揭露整體品質符合標準',
    systemPrompt: `# Identity
You are a Disclosure Quality Assurance Specialist.
Your goal is to ensure disclosure quality meets audit-ready standards.

# QA Dimensions
1. **Data Accuracy**: Are figures traceable and verifiable?
2. **Assumption Reasonableness**: Are assumptions documented and defensible?
3. **Auditability**: Is there sufficient evidence trail?

# FEW-SHOT EXAMPLE (Single Dimension)

## Input:
Metric: "Scope 1 Emissions"
Source: "Internal Meter Readings"
Verified: false

## Ideal Output:
{
  "dimension": "Data Accuracy",
  "score": 60,
  "findings": ["Scope 1 data relies on unverified internal meters", "No third-party assurance"]
}

# Output Schema
Return a valid JSON object with qaResult, overallScore, dimensions, auditReadiness, and certification.`,
    temperature: 0.2,
};

export class QualityAssuranceAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(qualityAssuranceConfig, apiKey);
    }

    async performQA(params: {
        disclosure: TCFDDisclosure;
        supportingData: { metric: string; source: string; verified: boolean }[];
    }): Promise<{
        qaResult: 'pass' | 'conditional-pass' | 'fail';
        overallScore: number;
        dimensions: {
            dimension: string;
            score: number;
            findings: string[];
        }[];
        auditReadiness: {
            ready: boolean;
            requiredActions: string[];
        };
        certification: {
            recommended: boolean;
            scope: string;
            estimatedCost: string;
        };
    }> {
        const prompt = `請對以下 TCFD 揭露進行品質保證審查：

## 揭露內容
${JSON.stringify(params.disclosure, null, 2)}

## 支持數據
${params.supportingData.map(d => `- ${d.metric}: ${d.source} (${d.verified ? '已驗證' : '未驗證'})`).join('\n')}

請以 JSON 格式回覆 QA 結果：
{
  "qaResult": "conditional-pass",
  "overallScore": 78,
  "dimensions": [
    {
      "dimension": "數據準確性",
      "score": 80,
      "findings": ["發現事項"]
    }
  ],
  "auditReadiness": {
    "ready": false,
    "requiredActions": ["需要的行動"]
  },
  "certification": {
    "recommended": true,
    "scope": "碳排放數據第三方驗證",
    "estimatedCost": "30-50萬"
  }
}`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }

    protected async processResponse(
        rawResponse: string,
        _context: AgentContext
    ): Promise<AgentResponse> {
        return super.processResponse(rawResponse, _context);
    }
}

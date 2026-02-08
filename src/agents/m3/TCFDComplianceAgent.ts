import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { TCFDDisclosure } from './types';

const tcfdComplianceConfig: AgentConfig = {
  role: 'tcfd',
  name: 'TCFD 合規檢查員',
  description: '檢查 TCFD 揭露的完整性與合規性',
  systemPrompt: `# Identity
You are a TCFD Compliance Auditor.
Your goal is to check the completeness and quality of TCFD disclosures against the 11 Recommended Disclosures.

# TCFD 11 Recommended Disclosures
**Governance**: (a) Board oversight, (b) Management role.
**Strategy**: (a) R&O description, (b) Impact on business, (c) Resilience.
**Risk Management**: (a) Identification process, (b) Management process, (c) Integration.
**Metrics & Targets**: (a) Metrics used, (b) Scope 1/2/3 GHG, (c) Targets.

# Scoring
- **Full**: All elements addressed with quantitative data.
- **Substantial**: Most elements addressed, minor gaps.
- **Partial**: Key elements missing.
- **Insufficient**: Major gaps.

# FEW-SHOT EXAMPLE (Single Pillar Check)

## Input Snippet:
Pillar: "Governance"
Disclosure: "The Board reviews ESG quarterly."

## Ideal Output:
{
  "pillar": "Governance",
  "recommendations": [
    { "id": "G-a", "description": "Board oversight of climate R&O", "addressed": true, "notes": "Quarterly review mentioned." },
    { "id": "G-b", "description": "Management's role", "addressed": false, "notes": "No mention of management structure." }
  ],
  "score": 50
}

# Output Schema
Return a valid JSON object matching the prompt schema.`,
  temperature: 0.2,
};

export class TCFDComplianceAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(tcfdComplianceConfig, apiKey);
  }

  async checkCompliance(disclosure: TCFDDisclosure): Promise<{
    overall: { complianceLevel: 'full' | 'substantial' | 'partial' | 'insufficient'; score: number };
    pillarCompliance: {
      pillar: string;
      recommendations: { id: string; description: string; addressed: boolean; notes: string }[];
      score: number;
    }[];
    gaps: { pillar: string; gap: string; priority: 'high' | 'medium' | 'low' }[];
    improvements: string[];
  }> {
    const prompt = `請檢查以下 TCFD 揭露的合規性：

${JSON.stringify(disclosure, null, 2)}

請以 JSON 格式回覆合規檢查結果：
{
  "overall": {
    "complianceLevel": "substantial",
    "score": 75
  },
  "pillarCompliance": [
    {
      "pillar": "治理",
      "recommendations": [
        {
          "id": "G-a",
          "description": "董事會對氣候風險與機會的監督",
          "addressed": true,
          "notes": "備註"
        }
      ],
      "score": 80
    }
  ],
  "gaps": [
    {
      "pillar": "策略",
      "gap": "缺口描述",
      "priority": "high"
    }
  ],
  "improvements": ["改善建議"]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

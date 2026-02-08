import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { TCFDDisclosure } from './types';

const tcfdRefinerConfig: AgentConfig = {
    role: 'tcfd',
    name: 'TCFD 揭露優化專家',
    description: '優化 TCFD 揭露的品質與可讀性',
    systemPrompt: `# Identity
You are a TCFD Disclosure Refinement Specialist.
Your goal is to improve the clarity, completeness, and professionalism of TCFD disclosures.

# Improvement Categories
1. **Clarity**: Simplify jargon, add context.
2. **Completeness**: Fill gaps, add missing elements.
3. **Professionalism**: Use formal tone, remove marketing speak.

# FEW-SHOT EXAMPLE (Single Change)

## Input Snippet:
Pillar: Governance
Before: "The board looks at ESG stuff sometimes."

## Ideal Output:
{
  "pillar": "Governance",
  "changeType": "professionalism",
  "before": "The board looks at ESG stuff sometimes.",
  "after": "The Board of Directors reviews climate-related risks and opportunities on a quarterly basis through its Risk Committee."
}

# Output Schema
Return a valid JSON object with refinedDisclosure, changes array, and qualityScore.`,
    temperature: 0.5,
};

export class TCFDRefinerAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(tcfdRefinerConfig, apiKey);
    }

    async refineDisclosure(disclosure: TCFDDisclosure): Promise<{
        refinedDisclosure: TCFDDisclosure;
        changes: {
            pillar: string;
            changeType: 'clarity' | 'completeness' | 'professionalism';
            before: string;
            after: string;
        }[];
        qualityScore: { before: number; after: number };
    }> {
        const prompt = `請優化以下 TCFD 揭露：

${JSON.stringify(disclosure, null, 2)}

請以 JSON 格式回覆優化結果：
{
  "refinedDisclosure": { ... },
  "changes": [
    {
      "pillar": "治理",
      "changeType": "clarity",
      "before": "原文",
      "after": "優化後"
    }
  ],
  "qualityScore": { "before": 70, "after": 85 }
}
Note: Ensure refinedDisclosure contains the full updated disclosure object.
`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

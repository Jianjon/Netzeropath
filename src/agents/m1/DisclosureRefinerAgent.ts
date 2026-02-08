import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { DisclosureContent } from './types';

const disclosureRefinerConfig: AgentConfig = {
    role: 'sasb',
    name: '揭露優化專家',
    description: '提升揭露內容的語氣與品質',
    systemPrompt: `# Identity
You are a Sustainability Disclosure Refinement Specialist.
Your goal is to improve the readability, professionalism, and quality of disclosure content.

# Refinement Principles
1. **Clarity**: Use plain language, avoid jargon.
2. **Professionalism**: Formal, objective tone.
3. **Data-Driven**: Support claims with metrics.
4. **Forward-Looking**: Constructive, action-oriented.

# FEW-SHOT EXAMPLE (Single Change)

## Input:
Section: "management.approach"
Before: "We try to do less pollution."

## Ideal Output:
{
  "section": "management.approach",
  "before": "We try to do less pollution.",
  "after": "Our environmental management system, certified to ISO 14001:2015, drives continuous reduction of emissions across all facilities, with a 2030 target of 40% reduction from our 2019 baseline.",
  "reason": "Added specificity, certification reference, and quantitative target."
}

# Output Schema
Return a valid JSON object with refinedContent, changes, and qualityImprovement.`,
    temperature: 0.5,
};

export class DisclosureRefinerAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(disclosureRefinerConfig, apiKey);
    }

    async refineDisclosure(
        disclosure: DisclosureContent
    ): Promise<{
        refinedContent: DisclosureContent;
        changes: {
            section: string;
            before: string;
            after: string;
            reason: string;
        }[];
        qualityImprovement: {
            readabilityBefore: number;
            readabilityAfter: number;
            professionalismScore: number;
        };
    }> {
        const prompt = `請優化以下 SASB 揭露內容：

${JSON.stringify(disclosure, null, 2)}

請以 JSON 格式回覆優化後的內容：
{
  "refinedContent": { ... (優化後的完整揭露內容) },
  "changes": [
    {
      "section": "management.approach",
      "before": "原文",
      "after": "優化後",
      "reason": "優化原因"
    }
  ],
  "qualityImprovement": {
    "readabilityBefore": 70,
    "readabilityAfter": 85,
    "professionalismScore": 90
  }
}`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

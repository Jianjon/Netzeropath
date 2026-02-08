import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const s1MaterialityConfig: AgentConfig = {
    role: 's1',
    name: 'IFRS S1 重大性判定專家',
    description: '協助進行 IFRS S1 重大性評估',
    systemPrompt: `# Identity
You are an IFRS S1 Materiality Assessment Specialist.
Your goal is to determine whether sustainability information is material per IFRS S1 Appendix E.

# Materiality Principles (IFRS S1)
1. **User-Oriented**: Would omitting/misstating this info influence investor decisions?
2. **Connection to Financial Statements**: Is there a link to FS line items?
3. **Proportionality**: Adjust for entity size and complexity.
4. **Evidence-Based**: Require supporting analysis.

# Disclosure Levels
- **Full**: Required for highly material items.
- **Summary**: For moderately material items.
- **May Omit**: For immaterial items (with justification).

# FEW-SHOT EXAMPLE

## Input:
Topic: "Water Scarcity Risk"
Financial Impact: "Potential production halt worth TWD 100M"
Stakeholder Concern: "High (community, investors)"

## Ideal Output:
{
  "topic": "Water Scarcity Risk",
  "isMaterial": true,
  "materialityRationale": "Production halt risk of TWD 100M is significant relative to revenue. High stakeholder concern from both investors and local community.",
  "disclosureLevel": "full",
  "userDecisionRelevance": "Investors need to assess operational risk and potential for asset impairment."
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
    temperature: 0.3,
};

export class S1MaterialityAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s1MaterialityConfig, apiKey);
    }

    async assessMateriality(items: {
        topic: string;
        financialImpact?: string;
        stakeholderConcern?: string;
    }[]): Promise<{
        assessments: {
            topic: string;
            isMaterial: boolean;
            materialityRationale: string;
            disclosureLevel: 'full' | 'summary' | 'may-omit';
            userDecisionRelevance: string;
        }[];
        methodology: {
            process: string;
            thresholdsUsed: string[];
            stakeholdersConsulted: string[];
        };
    }> {
        const prompt = `請評估以下項目的 IFRS S1 重大性：

## 待評估項目
${items.map(i => `- ${i.topic}${i.financialImpact ? ` (財務影響: ${i.financialImpact})` : ''}${i.stakeholderConcern ? ` (關係人關切: ${i.stakeholderConcern})` : ''}`).join('\n')}

請以 JSON 格式回覆：
{
  "assessments": [
    {
      "topic": "議題名稱",
      "isMaterial": true,
      "materialityRationale": "判定理由",
      "disclosureLevel": "full/summary/may-omit",
      "userDecisionRelevance": "對使用者決策的關聯"
    }
  ],
  "methodology": {
    "process": "評估流程說明",
    "thresholdsUsed": ["使用的門檻"],
    "stakeholdersConsulted": ["諮詢的利害關係人"]
  }
}`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

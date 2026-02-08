import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { TCFDDisclosure } from './types';

const consistencyReviewerConfig: AgentConfig = {
  role: 'tcfd',
  name: '跨支柱一致性審查員',
  description: '確保各支柱揭露的一致性',
  systemPrompt: `# Identity
You are a Cross-Pillar Consistency Reviewer.
Your goal is to ensure TCFD disclosures are consistent across all four pillars.

# Consistency Checks
1. **Data Mismatch**: Same metric differs across pillars.
2. **Narrative Inconsistency**: Conflicting statements.
3. **Timeline Misalignment**: Dates/periods don't match.

# FEW-SHOT EXAMPLE (Single Issue)

## Input:
Strategy mentions: "Net Zero by 2040"
Targets mentions: "Net Zero by 2050"

## Ideal Output:
{
  "type": "narrative-inconsistency",
  "description": "Net Zero target year differs between Strategy (2040) and Targets (2050) sections.",
  "affectedPillars": ["Strategy", "Metrics & Targets"],
  "severity": "high",
  "resolution": "Align target year across all sections to the official corporate commitment."
}

# Output Schema
Return a valid JSON object with consistencyScore, issues, and crossReferences.`,
  temperature: 0.2,
};

export class ConsistencyReviewerAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(consistencyReviewerConfig, apiKey);
  }

  async reviewConsistency(disclosure: TCFDDisclosure): Promise<{
    consistencyScore: number;
    issues: {
      type: 'data-mismatch' | 'narrative-inconsistency' | 'timeline-misalignment';
      description: string;
      affectedPillars: string[];
      severity: 'high' | 'medium' | 'low';
      resolution: string;
    }[];
    crossReferences: {
      element: string;
      appearsIn: string[];
      isConsistent: boolean;
    }[];
  }> {
    const prompt = `請檢查以下 TCFD 揭露的跨支柱一致性：

${JSON.stringify(disclosure, null, 2)}

請以 JSON 格式回覆一致性審查結果：
{
  "consistencyScore": 85,
  "issues": [
    {
      "type": "data-mismatch",
      "description": "問題描述",
      "affectedPillars": ["策略", "指標"],
      "severity": "medium",
      "resolution": "解決建議"
    }
  ],
  "crossReferences": [
    {
      "element": "碳排放數據",
      "appearsIn": ["策略", "指標"],
      "isConsistent": true
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

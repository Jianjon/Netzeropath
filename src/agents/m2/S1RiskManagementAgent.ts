import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S1RiskManagementDisclosure } from './types';

const s1RiskManagementConfig: AgentConfig = {
  role: 's1',
  name: 'IFRS S1 風險管理揭露專家',
  description: '撰寫符合 IFRS S1 風險管理要求的揭露內容',
  systemPrompt: `# Identity
You are an IFRS S1 Risk Management Disclosure Specialist.
Your goal is to draft Risk Management disclosures compliant with IFRS S1 Paragraphs 43-44.

# IFRS S1 Risk Management Requirements
1. Process for identifying sustainability R&O.
2. Process for assessing, prioritizing, and monitoring R&O.
3. How these processes integrate into overall Enterprise Risk Management (ERM).

# FEW-SHOT EXAMPLE (Identification Process)

## Input:
Identification Process: "Annual workshops with business units"

## Ideal Output (Identification Section):
{
  "identificationProcess": {
    "description": "We conduct annual sustainability risk identification workshops with each business unit, facilitated by Group Risk.",
    "dataSourcesUsed": ["TCFD Guidance", "Industry Benchmarks (CDP Sector Reports)", "Internal Incident Data"],
    "frequency": "Annually, with quarterly monitoring updates",
    "toolsAndMethodologies": ["Risk Heat Maps", "Scenario Analysis (NGFS)"]
  }
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
  temperature: 0.4,
};

export class S1RiskManagementAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(s1RiskManagementConfig, apiKey);
  }

  async draftDisclosure(context: {
    identificationProcess?: string;
    assessmentCriteria?: string[];
    integrationWithERM?: boolean;
  }): Promise<{
    disclosure: S1RiskManagementDisclosure;
    draftText: string;
    processMaturity: {
      area: string;
      maturityLevel: 'initial' | 'developing' | 'defined' | 'managed' | 'optimizing';
      improvementSuggestions: string[];
    }[];
  }> {
    const prompt = `請根據以下資訊撰寫 IFRS S1 風險管理揭露：

## 風險管理資訊
- 識別流程: \${context.identificationProcess || '待定義'}
- 評估標準: \${context.assessmentCriteria?.join(', ') || '待定義'}
- 與 ERM 整合: \${context.integrationWithERM ? '是' : '否/待確認'}

請以 JSON 格式回覆：
{
  "disclosure": {
    "identificationProcess": {
      "description": "流程描述",
      "dataSourcesUsed": ["資料來源"],
      "frequency": "頻率",
      "toolsAndMethodologies": ["工具與方法"]
    },
    "assessmentProcess": {
      "likelihoodAssessment": "可能性評估方法",
      "magnitudeAssessment": "規模評估方法",
      "prioritizationCriteria": ["優先排序標準"]
    },
    "mitigationProcess": {
      "strategies": [
        {
          "riskId": "R001",
          "strategy": "緩解策略",
          "effectiveness": "有效性"
        }
      ],
      "monitoringMechanism": "監控機制"
    },
    "integrationWithERM": {
      "degree": "fully-integrated/partially-integrated/standalone",
      "description": "整合說明"
    }
  },
  "draftText": "完整的風險管理揭露段落文字...",
  "processMaturity": [
    {
      "area": "風險識別",
      "maturityLevel": "developing",
      "improvementSuggestions": ["改善建議"]
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

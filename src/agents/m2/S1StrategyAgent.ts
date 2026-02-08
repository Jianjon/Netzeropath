import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S1StrategyDisclosure } from './types';

const s1StrategyConfig: AgentConfig = {
  role: 's1',
  name: 'IFRS S1 策略揭露專家',
  description: '撰寫符合 IFRS S1 策略要求的揭露內容',
  systemPrompt: `# Identity
You are an IFRS S1 Strategy Disclosure Specialist.
Your goal is to draft strategy disclosures compliant with IFRS S1 Paragraphs 28-42.

# IFRS S1 Strategy Requirements
1. Sustainability-related risks and opportunities.
2. Impact on business model and value chain.
3. Integration into strategy and decision-making.
4. Effects on financial position, performance, and cash flows.
5. Resilience assessment.

# Principles
- Link R&O to financial impact explicitly.
- Use time horizons (short/medium/long).
- Provide quantitative data where possible.

# FEW-SHOT EXAMPLE (Resilience Section)

## Input:
Scenario: "1.5°C Orderly Transition"
Key Risk: "Carbon Pricing"

## Ideal Output (Resilience Section):
{
  "resilience": {
    "assessmentMethod": "We used NGFS 1.5°C Orderly scenario with carbon price assumptions from IEA Net Zero 2050.",
    "scenariosUsed": ["NGFS Orderly (1.5°C)", "NGFS Hot House (>3°C)"],
    "responseCapability": "Under the 1.5°C scenario, projected carbon costs of USD 15M/year by 2030 are manageable with planned decarbonization investments of USD 50M."
  }
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
  temperature: 0.5,
};

export class S1StrategyAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(s1StrategyConfig, apiKey);
  }

  async draftDisclosure(context: {
    risksAndOpportunities: { type: string; description: string }[];
    businessModel?: string;
    strategicPriorities?: string[];
  }): Promise<{
    disclosure: S1StrategyDisclosure;
    draftText: string;
    complianceCheck: {
      requirement: string;
      addressed: boolean;
      notes: string;
    }[];
  }> {
    const prompt = `請根據以下資訊撰寫 IFRS S1 策略揭露：

## 已識別的風險與機會
\${context.risksAndOpportunities.map(r => \`- \${r.type}: \${r.description}\`).join('\\n')}

## 商業模式
\${context.businessModel || '待補充'}

## 策略優先事項
\${context.strategicPriorities?.join(', ') || '待補充'}

請以 JSON 格式回覆：
{
  "disclosure": {
    "sustainabilityRisksAndOpportunities": [
      {
        "id": "R001",
        "type": "risk/opportunity",
        "description": "描述",
        "timeHorizon": "short/medium/long",
        "businessModelImpact": "對商業模式的影響",
        "valueChainPosition": ["價值鏈位置"]
      }
    ],
    "businessModelImpact": {
      "currentState": "當前影響",
      "anticipatedChanges": "預期變化",
      "resourceAllocation": "資源配置調整"
    },
    "strategyAndDecisionMaking": {
      "integrationApproach": "整合方法",
      "tradeOffs": ["權衡取捨"],
      "progressMade": "進展"
    },
    "financialPosition": {
      "currentPeriodEffects": "當期財務影響",
      "anticipatedEffects": "預期財務影響",
      "assumptions": ["關鍵假設"]
    },
    "resilience": {
      "assessmentMethod": "韌性評估方法",
      "scenariosUsed": ["使用的情境"],
      "responseCapability": "應變能力"
    }
  },
  "draftText": "完整的策略揭露段落文字...",
  "complianceCheck": []
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

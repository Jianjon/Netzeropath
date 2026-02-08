import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { ClimateRisk, ClimateOpportunity } from '@/types';
import type { TCFDDisclosure, ScenarioAnalysisResult } from './types';

const tcfdWriterConfig: AgentConfig = {
  role: 'tcfd',
  name: 'TCFD 揭露撰寫專家',
  description: '撰寫符合 TCFD 架構的揭露內容',
  systemPrompt: `# Identity
You are a TCFD Disclosure Writer.
Your goal is to produce high-quality, compliant disclosure content aligned with the four TCFD pillars.

# TCFD Pillars
1. **Governance**: Board/Management oversight of climate risks.
2. **Strategy**: Impact on business, strategy, and financial planning.
3. **Risk Management**: Identification, assessment, and management processes.
4. **Metrics & Targets**: Key metrics (GHG, water) and targets (SBTs, Net Zero).

# FEW-SHOT EXAMPLE (Strategy Pillar Snippet)

## Input:
Risks: 3 transition risks (Policy, Tech, Market)
Scenario Analysis: Completed for 1.5C and >2C

## Ideal Output (Strategy Section):
"Our scenario analysis, based on IEA and NGFS pathways, reveals that under a 1.5°C scenario, we face significant transition risk from an estimated carbon price of USD 130/tonne by 2030. This could increase OpEx by TWD 50M annually. However, the same scenario presents opportunities in EV R&D. Under a >3°C scenario, physical risks dominate, with estimated asset impairment of TWD 100M due to sea-level rise affecting our Mailiao plant."

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
  temperature: 0.5,
};

export class TCFDWriterAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(tcfdWriterConfig, apiKey);
  }

  async writeDisclosure(data: {
    governance: { boardOversight: string; managementRole: string };
    risks: ClimateRisk[];
    opportunities: ClimateOpportunity[];
    scenarioAnalysis: ScenarioAnalysisResult[];
    strategies: { name: string; description: string }[];
    metrics: { name: string; value: any; unit: string }[];
    targets: { name: string; target: any; year: number }[];
  }): Promise<{
    disclosure: TCFDDisclosure;
    draftSections: {
      pillar: string;
      content: string;
      wordCount: number;
    }[];
  }> {
    const prompt = `請撰寫 TCFD 揭露內容：

## 輸入資料
- 治理: ${JSON.stringify(data.governance)}
- 風險數量: ${data.risks.length}
- 機會數量: ${data.opportunities.length}
- 情境分析: ${data.scenarioAnalysis.length} 個情境
- 策略: ${data.strategies.length} 項
- 指標: ${data.metrics.length} 項
- 目標: ${data.targets.length} 項

請以 JSON 格式回覆完整的 TCFD 揭露：
{
  "disclosure": {
    "governance": {
      "boardOversight": "董事會監督機制描述...",
      "managementRole": "管理階層角色描述..."
    },
    "strategy": {
      "risksAndOpportunities": "風險與機會描述...",
      "businessImpact": "對業務的影響...",
      "resilience": "情境分析與韌性..."
    },
    "riskManagement": {
      "identification": "識別流程...",
      "assessment": "評估流程...",
      "integration": "整合方式..."
    },
    "metricsAndTargets": {
      "metrics": "使用的指標...",
      "scope12Emissions": "範疇1+2排放...",
      "scope3Emissions": "範疇3排放...",
      "targets": "目標說明..."
    }
  },
  "draftSections": [
    {
      "pillar": "治理",
      "content": "完整的治理章節內容...",
      "wordCount": 300
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

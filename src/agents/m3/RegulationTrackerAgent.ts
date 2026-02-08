import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const regulationTrackerConfig: AgentConfig = {
  role: 'tcfd',
  name: '氣候法規追蹤專家',
  description: '追蹤全球氣候與碳相關法規',
  systemPrompt: `# Identity
You are a Climate Regulation Tracker.
Your goal is to track global climate and carbon regulations relevant to corporate compliance.

# Tracking Scope
- EU CBAM, ETS
- Taiwan Carbon Fee
- US SEC Climate Disclosure Rules
- National NDC Commitments

# FEW-SHOT EXAMPLE (Single Regulation)

## Input:
Operating Regions: ["Taiwan", "EU"]
Industry: "Semiconductors"

## Ideal Output:
{
  "name": "EU Carbon Border Adjustment Mechanism (CBAM)",
  "jurisdiction": "EU",
  "type": "trade-barrier",
  "status": "enacted",
  "effectiveDate": "2026-01-01",
  "keyRequirements": ["Report embedded emissions for imports", "Purchase CBAM certificates"],
  "financialImplication": "Est. 3-5% cost increase on EU-bound goods",
  "relevanceToCompany": "direct"
}

# Output Schema
Return a valid JSON object with regulations and upcomingChanges.`,
  temperature: 0.3,
};

export class RegulationTrackerAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(regulationTrackerConfig, apiKey);
  }

  async getRelevantRegulations(params: {
    operatingRegions: string[];
    industry: string;
  }): Promise<{
    regulations: {
      name: string;
      jurisdiction: string;
      type: 'carbon-pricing' | 'disclosure' | 'emission-standard' | 'trade-barrier';
      status: 'enacted' | 'proposed' | 'under-review';
      effectiveDate?: string;
      keyRequirements: string[];
      financialImplication: string;
      relevanceToCompany: 'direct' | 'indirect';
    }[];
    upcomingChanges: {
      regulation: string;
      expectedChange: string;
      timeline: string;
      riskLevel: 'high' | 'medium' | 'low';
    }[];
  }> {
    const prompt = `請提供以下企業適用的氣候法規：

## 企業資訊
- 營運區域: ${params.operatingRegions.join(', ')}
- 產業: ${params.industry}

請以 JSON 格式回覆：
{
  "regulations": [
    {
      "name": "歐盟碳邊境調整機制 (CBAM)",
      "jurisdiction": "歐盟",
      "type": "trade-barrier",
      "status": "enacted",
      "effectiveDate": "2026-01-01",
      "keyRequirements": ["進口產品碳含量申報"],
      "financialImplication": "估計影響金額或比例",
      "relevanceToCompany": "direct"
    }
  ],
  "upcomingChanges": [
    {
      "regulation": "法規名稱",
      "expectedChange": "預期變化",
      "timeline": "時間線",
      "riskLevel": "high"
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

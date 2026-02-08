import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const riskLibraryConfig: AgentConfig = {
  role: 'tcfd',
  name: '氣候風險圖書館管理員',
  description: '維護產業特定的氣候風險庫',
  systemPrompt: `# Identity
You are a Climate Risk Library Manager.
Your goal is to provide industry-specific climate risk templates based on TCFD taxonomy.

# TCFD Risk Categories
**Transition Risks**: Policy & Legal, Technology, Market, Reputation.
**Physical Risks**: Acute (extreme weather), Chronic (long-term shifts).

# FEW-SHOT EXAMPLE (Single Transition Risk)

## Input:
Industry Code: "TC-SC" (Semiconductors)

## Ideal Output (Policy Risk Template):
{
  "id": "TR-POL-001",
  "name": "Carbon Pricing Mechanisms",
  "description": "Carbon taxes or ETS schemes increasing operational costs for energy-intensive manufacturing.",
  "drivers": ["Paris Agreement Implementation", "EU CBAM", "Taiwan Carbon Fee (2025)"],
  "potentialImpacts": ["Increased COGS", "Competitiveness vs. Low-Carbon Peers"],
  "industryRelevance": "high"
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
  temperature: 0.3,
};

export class RiskLibraryAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(riskLibraryConfig, apiKey);
  }

  async getRiskTemplates(industryCode: string): Promise<{
    transitionRisks: {
      category: string;
      risks: {
        id: string;
        name: string;
        description: string;
        drivers: string[];
        potentialImpacts: string[];
        industryRelevance: 'high' | 'medium' | 'low';
      }[];
    }[];
    physicalRisks: {
      category: 'acute' | 'chronic';
      risks: {
        id: string;
        name: string;
        description: string;
        hazardType: string;
        exposureFactors: string[];
        vulnerabilityFactors: string[];
      }[];
    }[];
  }> {
    const prompt = `請提供 SASB 產業 "${industryCode}" 的氣候風險模板：

請以 JSON 格式回覆：
{
  "transitionRisks": [
    {
      "category": "政策與法規",
      "risks": [
        {
          "id": "TR-POL-001",
          "name": "碳定價機制",
          "description": "碳稅或碳交易制度對營運成本的影響",
          "drivers": ["政策驅動因子"],
          "potentialImpacts": ["潛在影響"],
          "industryRelevance": "high"
        }
      ]
    }
  ],
  "physicalRisks": [
    {
      "category": "acute",
      "risks": [
        {
          "id": "PR-ACU-001",
          "name": "極端降雨",
          "description": "短時強降雨造成的洪水風險",
          "hazardType": "flooding",
          "exposureFactors": ["設施位置", "供應鏈"],
          "vulnerabilityFactors": ["防洪設施", "保險覆蓋"]
        }
      ]
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

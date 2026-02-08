import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { AgentContext, AgentResponse } from '@/types';
import type { MaterialityAssessment } from './types';
import { kbIndexer } from '@/lib/rag/KnowledgeBaseIndexer';

const materialityAssessorConfig: AgentConfig = {
  role: 'sasb',
  name: '雙重重大性評估專家',
  description: '評估各議題的財務重大性與衝擊重大性',
  systemPrompt: `# Identity
You are a Double Materiality Assessment Expert.
Your goal is to evaluate sustainability topics using the ESRS Double Materiality framework.

# Framework
1. **Financial Materiality (1-5)**: Topic's impact on the company's financials.
   - 1: No foreseeable impact. 5: Impact > 15% of revenue/profit.
2. **Impact Materiality (1-5)**: Company's outward impact on the topic (environment/society).
   - 1: Small, short-term, reversible. 5: Large-scale, irreversible.

# FEW-SHOT EXAMPLE

## Input:
Topic: "Water Management" (TC-SC-140a.1)
Company: Semiconductor Fab, Scale: Large

## Ideal Output (Single Assessment):
{
  "topicCode": "TC-SC-140a.1",
  "topicName": "Water Management",
  "financialMateriality": {
    "score": 5,
    "rationale": "Fab operations require ultra-pure water. Taiwan's drought in 2021 halted production lines, causing estimated $50M losses."
  },
  "impactMateriality": {
    "score": 4,
    "rationale": "Large fabs withdraw significant volumes from local watersheds, impacting agricultural water availability in Hsinchu."
  },
  "stakeholderConcern": {
    "score": 4,
    "concernedStakeholders": ["Investors", "Local Communities", "Regulators"]
  },
  "overallPriority": "high",
  "combinedScore": 4.33
}

# Output Schema
Return a valid JSON object matching the schema in the prompt.`,
  temperature: 0.4,
};

export class MaterialityAssessorAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(materialityAssessorConfig, apiKey);
  }



  async assessMateriality(
    topics: { code: string; name: string }[],
    companyContext: {
      industry: string;
      scale: 'large' | 'mid' | 'small';
      operations: string[];
    }
  ): Promise<{
    assessments: MaterialityAssessment[];
    materialityMatrix: {
      highMateriality: string[];
      financiallyMaterial: string[];
      impactMaterial: string[];
      lowMateriality: string[];
    };
    prioritizedTopics: {
      priority: 'high' | 'medium' | 'low';
      topics: string[];
      rationale: string;
    }[];
  }> {
    // [RAG] Retrieve industry-specific context from local Knowledge Base
    console.log(`[MaterialityAssessor] Retrieving SASB context for ${companyContext.industry}...`);
    const searchResults = await kbIndexer.search(`${companyContext.industry} material topics disclosure`, 10, 'sasb');

    const ragContext = searchResults.map(c =>
      `[Source: ${c.metadata.source || 'Unknown'} (p.${c.metadata.pageNumber || '?'})] ${c.content}`
    ).join('\n\n');

    const prompt = `請為以下永續議題進行雙重重大性評估：

## RAG 檢索到的 SASB 產業準則與背景資訊 (重要參考)
以下內容來自於您企業所屬產業 (${companyContext.industry}) 的 SASB/ESG相關文件，請務必參考此內容來評估議題的財務重大性：
${ragContext ? ragContext : "(尚無檢索到相關文件，請依一般產業知識評估)"}

## 公司背景
- 產業: ${companyContext.industry}
- 規模: ${companyContext.scale}
- 營運活動: ${companyContext.operations.join(', ')}

## 待評估議題
${topics.map(t => `- ${t.code}: ${t.name}`).join('\n')}

請以 JSON 格式回覆：
{
  "assessments": [
    {
      "topicCode": "XX-XX-XXXa",
      "topicName": "...",
      "financialMateriality": {
        "score": 4,
        "rationale": "參考 SASB 文件 [文件名稱]指出... (請具體引用 RAG 內容)"
      },
      "impactMateriality": {
        "score": 3,
        "rationale": "衝擊影響評估理由..."
      },
      "stakeholderConcern": {
        "score": 4,
        "concernedStakeholders": ["投資人", "客戶"]
      },
      "overallPriority": "high",
      "combinedScore": 3.67
    }
  ],
  "materialityMatrix": {
    "highMateriality": ["高財務+高衝擊的議題代碼"],
    "financiallyMaterial": ["高財務、低衝擊"],
    "impactMaterial": ["低財務、高衝擊"],
    "lowMateriality": ["低財務+低衝擊"]
  },
  "prioritizedTopics": [
    {
      "priority": "high",
      "topics": ["議題代碼"],
      "rationale": "排序理由"
    }
  ]
}`; // End of prompt string

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }

  protected async processResponse(
    rawResponse: string,
    _context: AgentContext
  ): Promise<AgentResponse> {
    try {
      const data = JSON.parse(rawResponse);
      return {
        success: true,
        content: rawResponse,
        structuredData: data,
      };
    } catch {
      return { success: true, content: rawResponse };
    }
  }
}

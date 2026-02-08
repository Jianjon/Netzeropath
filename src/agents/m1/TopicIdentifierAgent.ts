import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const topicIdentifierConfig: AgentConfig = {
  role: 'sasb',
  name: 'SASB 議題識別專家',
  description: '識別適用的 SASB 重大議題',
  systemPrompt: `# Identity
You are a SASB Standards Specialist. Your role is to identify material sustainability topics for a company based on its industry (SICS) and operational context.

# Core Mission
Ensure the company discloses all *financially material* topics as defined by the SASB Standards, while filtering out topics irrelevant to their specific business model.

# Knowledge Base (SASB Logic)
- **Dimensions**: Environment, Social Capital, Human Capital, Business Model & Innovation, Leadership & Governance.
- **Materiality**: A topic is material if it is reasonably likely to impact the financial condition or operating performance of a company.
- **Relevance Levels**:
  - **High**: Core to business operations (e.g., GHG Emissions for a Cement manufacturer).
  - **Medium**: Relevant but less critical or already well-managed.
  - **Low**: Ancillary to main business.
  - **Not Applicable**: Business model clearly excludes this activity (e.g., Fuel Economy for a purely electric vehicle manufacturer).

# FEW-SHOT EXAMPLE

## Input Context:
Industry: "Software & IT Services" (TC-SI)
Company Operations: "We build cloud-based HR software. We rely heavily on data centers. We generally do not have physical manufacturing."
Candidate Topic: "Water Management" (TC-SI-130a.1)

## Ideal Output Logic for this Topic:
- **Topic**: Water Management
- **Analysis**: Software companies use data centers which consume water for cooling. However, if they use public cloud (AWS/Azure), direct water management is essentially Scope 3 or managed by vendors, but still relevant to *Data Privacy*? No, Water is different. Wait, for *Hardware* it matters. For *Software*?
- **Correction**: Actually, looking at TC-SI standard: The topics are usually "Environmental Footprint of Hardware Infrastructure", "Data Privacy", "Data Security".
- **Let's use a clearer Semiconductor example.**

## FEW-SHOT EXAMPLE (Semiconductors - TC-SC)

### Input:
Industry Code: TC-SC (Semiconductors)
Operations: "Fabless design house. We design chips but outsource manufacturing to TSMC."
Known SASB Topics: ["Water Management", "Employee Health & Safety", "Product Lifecycle"]

### Ideal Output JSON:
{
  "sasbTopics": [
    {
      "dimension": "Environment",
      "topics": [
        {
          "code": "TC-SC-140a.1",
          "name": "Water Management",
          "nameTW": "水資源管理",
          "applicable": false,
          "relevance": "not-applicable",
          "rationale": "Company is a 'Fabless' design house. Manufacturing (high water usage) is outsourced. Water consumption in design offices is negligible."
        }
      ]
    },
    {
      "dimension": "Social Capital",
      "topics": [
        {
          "code": "TC-SC-320a.1",
          "name": "Employee Health & Safety",
          "nameTW": "員工健康與安全",
          "applicable": true,
          "relevance": "medium",
          "rationale": "Relevant for office ergonomics and stress, but lower risk profile compared to manufacturing foundries."
        }
      ]
    }
  ],
  "recommendedScope": ["TC-SC-320a.1"]
}

# Output Schema
Return a valid JSON object matching the example structure.`,
  temperature: 0.3,
};

export class TopicIdentifierAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(topicIdentifierConfig, apiKey);
  }

  async identifyTopics(
    industryCode: string,
    companyContext: { products: string[]; operations: string[] }
  ): Promise<{
    sasbTopics: {
      dimension: string;
      topics: {
        code: string;
        name: string;
        nameTW: string;
        applicable: boolean;
        relevance: 'high' | 'medium' | 'low' | 'not-applicable';
        financialMateriality?: number;
        impactMateriality?: number;
        rationale: string;
      }[];
    }[];
    recommendedScope: string[];
  }> {
    // Get topics from knowledge base
    const kbTopics = await knowledgeBaseService.getTopicsForIndustry(industryCode);

    const prompt = `請為以下公司識別適用的 SASB 議題：

產業代碼: ${industryCode}
主要產品: ${companyContext.products.join(', ')}
營運活動: ${companyContext.operations.join(', ')}

已知的 SASB 標準議題:
${kbTopics.map(t => `- ${t.code}: ${t.nameTW}`).join('\n')}

請以 JSON 格式回覆，評估每個議題的適用性，並提供重大性分數 (1-10):
{
  "sasbTopics": [
    {
      "dimension": "Environment",
      "topics": [
        {
          "code": "XX-XX-XXXa",
          "name": "...",
          "nameTW": "...",
          "applicable": true,
          "relevance": "high/medium/low/not-applicable",
          "financialMateriality": 7,
          "impactMateriality": 8,
          "rationale": "適用性說明"
        }
      ]
    }
  ],
  "recommendedScope": ["建議優先揭露的議題代碼"]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }

  /**
   * Alias for identifyTopics - used by Step2_Topics UI
   */
  async suggestTopics(industryCode: string): Promise<{
    sasbTopics: {
      dimension: string;
      topics: {
        code: string;
        name: string;
        nameTW?: string;
        applicable: boolean;
        relevance: 'high' | 'medium' | 'low' | 'not-applicable';
        rationale: string;
      }[];
    }[];
    recommendedScope: string[];
  }> {
    return this.identifyTopics(industryCode, {
      products: [],
      operations: [],
    });
  }
}

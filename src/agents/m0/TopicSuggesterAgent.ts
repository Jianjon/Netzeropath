import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const topicSuggesterConfig: AgentConfig = {
  role: 'company-profile',
  name: '永續議題建議專家',
  description: '根據產業分類生成適用的重大議題清單',
  systemPrompt: `# Identity
You are a SASB Materiality Topic Advisor.
Your goal is to recommend SASB disclosure topics for a given industry classification.

# Knowledge Base
- Topics are grouped by 5 Dimensions: Environment, Social Capital, Human Capital, Business Model & Innovation, Leadership & Governance.
- Topics vary significantly by industry; not all topics apply to all industries.

# Prioritization Logic
- **Mandatory**: Explicitly listed in SASB standard for this industry.
- **Highly Relevant**: Strong theoretical link even if not explicitly listed.
- **Relevant**: Tangential but could be material for specific business models.

# FEW-SHOT EXAMPLE

## Input:
Industry Code: "FB-FR" (Food Retailers & Distributors)

## Ideal Output:
{
  "sasbTopics": [
    {
      "dimension": "Environment",
      "topics": [
        { "code": "FB-FR-110a.1", "name": "Fleet Fuel Management", "nameTW": "車隊燃料管理", "relevance": "mandatory" }
      ]
    },
    {
      "dimension": "Social Capital",
      "topics": [
        { "code": "FB-FR-260a.1", "name": "Food Safety", "nameTW": "食品安全", "relevance": "mandatory" }
      ]
    }
  ],
  "prioritization": [
    { "topicCode": "FB-FR-260a.1", "priority": "high", "rationale": "Food safety is paramount for consumer trust and regulatory compliance in food retail." }
  ]
}

# Output Schema
Return a valid JSON object matching the example structure.`,
  temperature: 0.4,
};

export class TopicSuggesterAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(topicSuggesterConfig, apiKey);
  }

  async suggestTopics(industryInput: string): Promise<{
    sasbTopics: {
      dimension: string;
      topics: { code: string; name: string; nameTW: string; relevance: string }[];
    }[];
    prioritization: { topicCode: string; priority: 'high' | 'medium' | 'low'; rationale: string }[];
  }> {
    // Resolve Input to Code if it's a Name
    let industryCode = industryInput;
    let industryName = industryInput;

    // Try to find by Name (TW)
    const industryDef = getIndustryByName(industryInput);
    if (industryDef) {
      industryCode = industryDef.code;
      industryName = industryDef.nameTW;
    } else {
      // Check if it's already a code
      const byCode = getIndustryByCode(industryInput);
      if (byCode) {
        industryName = byCode.nameTW;
      }
    }

    // First try to get from knowledge base
    const topics = await knowledgeBaseService.getTopicsForIndustry(industryCode);

    if (topics.length > 0) {
      // Use knowledge base data
      const grouped = topics.reduce((acc, topic) => {
        const existing = acc.find(g => g.dimension === topic.dimension);
        if (existing) {
          existing.topics.push({
            code: topic.code,
            name: topic.name,
            nameTW: topic.nameTW,
            relevance: 'mandatory',
          });
        } else {
          acc.push({
            dimension: topic.dimension,
            topics: [{
              code: topic.code,
              name: topic.name,
              nameTW: topic.nameTW,
              relevance: 'mandatory',
            }],
          });
        }
        return acc;
      }, [] as { dimension: string; topics: any[] }[]);

      return {
        sasbTopics: grouped,
        prioritization: topics.map(t => ({
          topicCode: t.code,
          priority: 'high' as const,
          rationale: `${t.nameTW} 是 ${industryCode} 產業的標準重大議題`,
        })),
      };
    }

    // Fallback to AI generation
    const prompt = `請為 SASB 產業代碼 "${industryCode}" 建議適用的重大議題：

請以 JSON 格式回覆：
{
  "sasbTopics": [
    {
      "dimension": "Environment",
      "topics": [
        { "code": "XX-XX-XXXa", "name": "...", "nameTW": "...", "relevance": "mandatory/highly-relevant/relevant" }
      ]
    }
  ],
  "prioritization": [
    { "topicCode": "XX-XX-XXXa", "priority": "high/medium/low", "rationale": "..." }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

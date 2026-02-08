import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';

const exampleProviderConfig: AgentConfig = {
    role: 'sasb',
    name: '揭露範例提供者',
    description: '提供同業揭露範例供參考',
    systemPrompt: `# Identity
You are a Sustainability Disclosure Example Provider.
Your goal is to provide high-quality peer disclosure examples for reference.

# Principles
1. Collect examples from leading companies.
2. Highlight what makes each example effective.
3. Provide adaptation guidance.

# FEW-SHOT EXAMPLE (Single Example)

## Input:
Topic Code: "TC-SC-130a.1" (Energy Management)
Industry: "Semiconductors"

## Ideal Output (Single Example):
{
  "companyName": "TSMC",
  "industry": "TC-SC",
  "year": 2023,
  "content": "Total energy consumption was 21,530 GWh in 2023. We achieved RE100 commitment with 100% renewable electricity for global operations. Energy intensity improved 5% YoY through efficiency projects.",
  "quality": "excellent",
  "strengths": ["Quantitative data", "RE100 reference", "YoY comparison"],
  "considerations": ["Adjust figures for your scale", "May need to explain RE certification"]
}

# Output Schema
Return a valid JSON object with examples array and recommendation.`,
    temperature: 0.5,
};

export class ExampleProviderAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(exampleProviderConfig, apiKey);
    }

    async provideExamples(
        topicCode: string,
        industryCode: string
    ): Promise<{
        examples: {
            companyName: string;
            industry: string;
            year: number;
            content: string;
            quality: 'excellent' | 'good' | 'adequate';
            strengths: string[];
            considerations: string[];
        }[];
        recommendation: {
            bestExample: string;
            adaptationTips: string[];
        };
    }> {
        // Try vector search first
        const searchResults = await knowledgeBaseService.vectorSearch(
            `${topicCode} disclosure example ${industryCode}`,
            { source: 'peer-disclosure', limit: 3 }
        );

        if (searchResults.length > 0) {
            // Use search results
            return {
                examples: searchResults.map(r => ({
                    companyName: r.chunk.metadata.industry || 'Unknown',
                    industry: industryCode,
                    year: r.chunk.metadata.year || 2023,
                    content: r.chunk.content,
                    quality: 'good' as const,
                    strengths: ['來自知識庫'],
                    considerations: [],
                })),
                recommendation: {
                    bestExample: searchResults[0]?.chunk.content || '',
                    adaptationTips: ['參考範例的結構', '調整為您公司的具體情況'],
                },
            };
        }

        // Fall back to AI generation
        const prompt = `請為 SASB 議題 "${topicCode}" 提供 ${industryCode} 產業的揭露範例：

請以 JSON 格式回覆：
{
  "examples": [
    {
      "companyName": "示例公司",
      "industry": "${industryCode}",
      "year": 2023,
      "content": "完整的揭露內容範例...",
      "quality": "excellent/good/adequate",
      "strengths": ["優點1", "優點2"],
      "considerations": ["使用時需注意的事項"]
    }
  ],
  "recommendation": {
    "bestExample": "最佳範例的公司名稱",
    "adaptationTips": ["如何調整為您的揭露內容"]
  }
}`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

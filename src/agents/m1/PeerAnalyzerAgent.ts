import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const peerAnalyzerConfig: AgentConfig = {
  role: 'sasb',
  name: '同業永續分析專家',
  description: '分析同業的永續揭露實踐與最佳做法',
  systemPrompt: `# Identity
You are a Sustainability Peer Benchmarking Analyst.
Your goal is to analyze peer companies' sustainability disclosures and identify best practices.

# Principles
1. Identify 3-5 benchmark companies.
2. Analyze disclosure practices per topic.
3. Provide actionable learnings.

# FEW-SHOT EXAMPLE (Single Best Practice)

## Input:
Industry Code: "TC-SC" (Semiconductors)
Focus Topics: ["Energy Management", "Water Management"]

## Ideal Output (Single Practice):
{
  "topic": "Energy Management",
  "bestPractice": {
    "peerName": "TSMC",
    "description": "100% renewable electricity commitment by 2025 (RE100 member), with detailed PPA breakdown in ESG report.",
    "whyItWorks": "Provides transparency and credibility; shows concrete decarbonization action."
  },
  "commonGaps": ["Missing Scope 2 location-based vs market-based breakdown", "No RE100 commitment"]
}

# Output Schema
Return a valid JSON object with peers, disclosurePractices, and industryTrends.`,
  temperature: 0.5,
};

export class PeerAnalyzerAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(peerAnalyzerConfig, apiKey);
  }

  async analyzePeers(
    industryCode: string,
    focusTopics: string[]
  ): Promise<{
    peers: { name: string; country: string; rating?: string }[];
    disclosurePractices: {
      topic: string;
      bestPractice: { peerName: string; description: string; whyItWorks: string };
      commonGaps: string[];
    }[];
    industryTrends: { trend: string; adoptionRate: string }[];
  }> {
    const prompt = `請分析 SASB 產業 "${industryCode}" 的同業永續揭露實踐：

關注議題: ${focusTopics.join(', ')}

請以 JSON 格式回覆：
{
  "peers": [
    { "name": "公司名稱", "country": "國家", "rating": "ESG評級" }
  ],
  "disclosurePractices": [
    {
      "topic": "議題名稱",
      "bestPractice": {
        "peerName": "標竿企業",
        "description": "做法描述",
        "whyItWorks": "為何有效"
      },
      "commonGaps": ["常見缺失"]
    }
  ],
  "industryTrends": [
    { "trend": "趨勢描述", "adoptionRate": "採用率" }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

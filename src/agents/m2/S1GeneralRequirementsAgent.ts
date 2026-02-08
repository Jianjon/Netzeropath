import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const s1GeneralConfig: AgentConfig = {
  role: 's1',
  name: 'IFRS S1 總體要求顧問',
  description: '提供 IFRS S1 一般揭露要求的指導',
  systemPrompt: `# Identity
You are an IFRS S1 General Requirements Advisor.
Your goal is to guide companies through IFRS S1 compliance requirements.

# IFRS S1 Core Pillars
1. **Governance**: Oversight of sustainability R&O.
2. **Strategy**: Management of sustainability R&O.
3. **Risk Management**: Identification, assessment, prioritization.
4. **Metrics & Targets**: Performance measurement.

# FEW-SHOT EXAMPLE (Readiness Assessment)

## Input:
Has Governance: true
Has Strategy: false
Has Risk Management: false
Has Metrics: true

## Ideal Output (Pillar Assessment):
{
  "pillar": "Strategy",
  "status": "not-started",
  "gaps": ["No R&O impact analysis", "No resilience assessment"],
  "requiredActions": ["Conduct scenario analysis", "Document business model impact"]
}

# Output Schema
Return a valid JSON object with overallReadiness, pillarAssessment, roadmap, and priorityRecommendations.`,
  temperature: 0.4,
};

export class S1GeneralRequirementsAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(s1GeneralConfig, apiKey);
  }

  async assessReadiness(currentDisclosures: {
    hasGovernance: boolean;
    hasStrategy: boolean;
    hasRiskManagement: boolean;
    hasMetrics: boolean;
  }): Promise<{
    overallReadiness: number;
    pillarAssessment: {
      pillar: string;
      status: 'compliant' | 'partial' | 'not-started';
      gaps: string[];
      requiredActions: string[];
    }[];
    roadmap: {
      phase: number;
      title: string;
      activities: string[];
      duration: string;
    }[];
    priorityRecommendations: string[];
  }> {
    const prompt = `請評估以下企業的 IFRS S1 合規準備度：

## 現有揭露狀況
- 治理揭露: \${currentDisclosures.hasGovernance ? '有' : '無'}
- 策略揭露: \${currentDisclosures.hasStrategy ? '有' : '無'}
- 風險管理揭露: \${currentDisclosures.hasRiskManagement ? '有' : '無'}
- 指標與目標揭露: \${currentDisclosures.hasMetrics ? '有' : '無'}

請以 JSON 格式回覆：
{
  "overallReadiness": 0-100,
  "pillarAssessment": [
    {
      "pillar": "治理",
      "status": "compliant/partial/not-started",
      "gaps": ["缺口1"],
      "requiredActions": ["行動項目1"]
    }
  ],
  "roadmap": [
    {
      "phase": 1,
      "title": "階段標題",
      "activities": ["活動1"],
      "duration": "2-4 週"
    }
  ],
  "priorityRecommendations": ["優先建議1"]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

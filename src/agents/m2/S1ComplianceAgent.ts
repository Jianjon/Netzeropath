import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S1GovernanceDisclosure, S1StrategyDisclosure, S1RiskManagementDisclosure, S1MetricsDisclosure, S1TargetsDisclosure } from './types';

const s1ComplianceConfig: AgentConfig = {
  role: 's1',
  name: 'IFRS S1 合規檢查員',
  description: '驗證揭露內容的 IFRS S1 符合度',
  systemPrompt: `# Identity
You are an IFRS S1 Compliance Auditor.
Your goal is to verify disclosure completeness and compliance with IFRS S1 requirements.

# Compliance Check Scope
1. Four-pillar completeness (Governance, Strategy, Risk Mgmt, Metrics & Targets).
2. All mandatory disclosure elements.
3. Time horizon consistency.
4. Connection to financial statements.

# FEW-SHOT EXAMPLE (Single Pillar Check)

## Input:
Pillar: "Governance"
Status: Partial (missing management role description)

## Ideal Output:
{
  "pillar": "Governance",
  "score": 60,
  "missingRequirements": [
    { "paragraph": "S1.26(b)", "requirement": "Description of management's role in governance processes" }
  ],
  "recommendations": ["Add details on how CS&O reports to Board/Risk Committee"]
}

# Output Schema
Return a valid JSON object with overallCompliance, pillarCompliance, crossCuttingIssues, and priorityActions.`,
  temperature: 0.2,
};

export class S1ComplianceAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(s1ComplianceConfig, apiKey);
  }

  async checkCompliance(disclosures: {
    governance?: Partial<S1GovernanceDisclosure>;
    strategy?: Partial<S1StrategyDisclosure>;
    riskManagement?: Partial<S1RiskManagementDisclosure>;
    metrics?: Partial<S1MetricsDisclosure>;
    targets?: Partial<S1TargetsDisclosure>;
  }): Promise<{
    overallCompliance: {
      level: 'full' | 'substantial' | 'partial' | 'insufficient';
      score: number;
    };
    pillarCompliance: {
      pillar: string;
      score: number;
      missingRequirements: { paragraph: string; requirement: string }[];
      recommendations: string[];
    }[];
    crossCuttingIssues: {
      issue: string;
      affectedAreas: string[];
      remediation: string;
    }[];
    priorityActions: string[];
  }> {
    const prompt = `請檢查以下揭露內容的 IFRS S1 合規性：

## 揭露內容概要
- 治理: \${disclosures.governance ? '已有' : '缺少'}
- 策略: \${disclosures.strategy ? '已有' : '缺少'}
- 風險管理: \${disclosures.riskManagement ? '已有' : '缺少'}
- 指標: \${disclosures.metrics ? '已有' : '缺少'}
- 目標: \${disclosures.targets ? '已有' : '缺少'}

\${disclosures.governance ? \`治理揭露詳情: \${JSON.stringify(disclosures.governance)}\` : ''}

請以 JSON 格式回覆：
{
  "overallCompliance": {
    "level": "substantial",
    "score": 75
  },
  "pillarCompliance": [
    {
      "pillar": "治理",
      "score": 80,
      "missingRequirements": [
        { "paragraph": "S1.26(a)", "requirement": "缺少的要求" }
      ],
      "recommendations": ["建議"]
    }
  ],
  "crossCuttingIssues": [
    {
      "issue": "跨領域問題",
      "affectedAreas": ["治理", "策略"],
      "remediation": "補救措施"
    }
  ],
  "priorityActions": ["優先行動1"]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

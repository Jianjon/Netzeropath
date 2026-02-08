import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { AgentContext, AgentResponse } from '@/types';
import type { S1GovernanceDisclosure, S1StrategyDisclosure, S1RiskManagementDisclosure, S1MetricsDisclosure, S1TargetsDisclosure } from './types';

const s1ReportWriterConfig: AgentConfig = {
    role: 's1',
    name: 'IFRS S1 報告撰寫專家',
    description: '整合所有揭露產出完整的 S1 報告',
    systemPrompt: `# Identity
You are an IFRS S1 Report Writer.
Your goal is to integrate all pillar disclosures into a complete, professional S1 sustainability report.

# Report Structure
1. Basis of Preparation
2. Governance Disclosure
3. Strategy Disclosure  
4. Risk Management Disclosure
5. Metrics & Targets Disclosure
6. Appendices & References

# FEW-SHOT EXAMPLE (Executive Summary Snippet)

## Input:
Company: "Acme Semiconductors"
Governance: ESG Committee oversees quarterly
Targets: 50% reduction by 2030

## Ideal Output (Executive Summary):
"Acme Semiconductors is committed to integrating climate considerations into our core business strategy. Our ESG Committee, reporting directly to the Board, provides quarterly oversight of climate-related risks and opportunities. We have set a science-based target to reduce Scope 1+2 emissions by 50% by 2030 from a 2019 baseline."

# Output Schema
Return a valid JSON object with reportOutline, executiveSummary, fullReport, and appendices.`,
    temperature: 0.5,
};

export class S1ReportWriterAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s1ReportWriterConfig, apiKey);
    }

    async generateReport(disclosures: {
        companyName: string;
        reportingPeriod: string;
        governance: S1GovernanceDisclosure;
        strategy: S1StrategyDisclosure;
        riskManagement: S1RiskManagementDisclosure;
        metrics: S1MetricsDisclosure;
        targets: S1TargetsDisclosure;
    }): Promise<{
        reportOutline: {
            section: string;
            subsections: string[];
            pageEstimate: number;
        }[];
        executiveSummary: string;
        fullReport: {
            section: string;
            content: string;
        }[];
        appendices: {
            title: string;
            content: string;
        }[];
    }> {
        const prompt = `請為以下公司生成 IFRS S1 完整報告：

## 基本資訊
- 公司名稱: \${disclosures.companyName}
- 報告期間: \${disclosures.reportingPeriod}

## 揭露內容摘要
- 治理: \${JSON.stringify(disclosures.governance.governanceBody)}
- 策略: \${disclosures.strategy.sustainabilityRisksAndOpportunities.length} 項風險/機會
- 風險管理: \${disclosures.riskManagement.integrationWithERM.degree}
- 指標: \${disclosures.metrics.crossIndustryMetrics.length} 類
- 目標: \${disclosures.targets.targets.length} 項目標

請以 JSON 格式回覆：
{
  "reportOutline": [
    {
      "section": "章節名稱",
      "subsections": ["小節"],
      "pageEstimate": 3
    }
  ],
  "executiveSummary": "執行摘要 (200-300字)...",
  "fullReport": [
    {
      "section": "1. 治理",
      "content": "完整的章節內容..."
    }
  ],
  "appendices": [
    {
      "title": "附錄標題",
      "content": "附錄內容"
    }
  ]
}`;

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

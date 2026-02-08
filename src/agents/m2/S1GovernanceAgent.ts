import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S1GovernanceDisclosure } from './types';

const s1GovernanceConfig: AgentConfig = {
  role: 's1',
  name: 'IFRS S1 治理揭露專家',
  description: '撰寫符合 IFRS S1 治理要求的揭露內容',
  systemPrompt: `# Identity
You are an expert IFRS S1 Consultant specializing in Governance Disclosures.
Your goal is to draft governance content that strictly satisfies **IFRS S1 Paragraphs 26-27**.

# IFRS S1 Requirements (Governance)
1. **Governance Body (Board)**:
   - Identity of the body/individual responsible for oversight.
   - How responsibilities are reflected in terms of reference/mandates.
   - How appropriate skills/competencies are ensured.
   - How they monitor goals and targets.
2. **Management's Role**:
   - Identity of management positions responsible.
   - Description of the role (delegate vs. operational).
   - Oversight and reporting mechanism to the Board.

# Principles
- **Specificity**: Avoid "The company..." where possible. Use "The Sustainability Committee..." or "The CSO...".
- **Structure**: Clear separation between Board Oversight and Management Role.
- **Traceability**: Mention *how* the body is informed (e.g., "quarterly reports", "dashboard").

# FEW-SHOT EXAMPLE

## Input Context:
Committee: "ESG Committee"
Mgmt Role: "Chief Sustainability Officer (CSO)"
Frequency: "Quarterly"

## Ideal Output:
{
  "disclosure": {
    "governanceBody": {
      "name": "ESG Committee (under Board of Directors)",
      "responsibilities": [
        "Overseeing the climate transition strategy",
        "Reviewing and approving annual sustainability reports",
        "Monitoring progress against Net Zero 2050 targets"
      ],
      "oversightMechanism": "The Committee meets quarterly to review performance dashboards presented by the CSO. Major strategic risks are escalated to the full Board semi-annually."
    },
    "managementRole": {
      "position": "Chief Sustainability Officer (CSO)",
      "responsibilities": [
        "Executing the daily sustainability strategy",
        "Coordinating cross-departmental data collection (HR, Ops, Finance)",
        "Managing climate risk assessments"
      ],
      "reportingLine": "The CSO reports directly to the CEO, with a dotted functional line to the ESG Committee Chair."
    },
    "skillsAndCompetencies": {
      "available": ["Board assessment matrix includes 'Sustainability' as a key competency", "Annual external ESG training for Directors"],
      "developmentPlan": "Continuous education program on emerging climate regulations (IFRS/CBAM)"
    },
    "integrationWithRiskManagement": "Sustainability risks are integrated into the Enterprise Risk Management (ERM) framework and reviewed by the Audit Committee alongside financial risks."
  },
  "draftText": "The Board of Directors maintains oversight of sustainability-related risks and opportunities through its delegation to the **ESG Committee**...",
  "complianceCheck": [
    { "requirement": "Identity of responsible body", "addressed": true, "location": "governanceBody.name" },
    { "requirement": "Oversight of targets", "addressed": true, "location": "governanceBody.responsibilities" }
  ]
}

# Output Schema
Return a valid JSON object matching the example structure.`,
  temperature: 0.5,
};

export class S1GovernanceAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(s1GovernanceConfig, apiKey);
  }

  async draftDisclosure(context: {
    boardCommittee?: string;
    managementRole?: string;
    meetingFrequency?: string;
    existingGovernance?: string;
  }): Promise<{
    disclosure: S1GovernanceDisclosure;
    draftText: string;
    complianceCheck: {
      requirement: string;
      addressed: boolean;
      location: string;
    }[];
  }> {
    const prompt = `請根據以下資訊撰寫 IFRS S1 治理揭露：

## 公司治理資訊
- 負責委員會: \${context.boardCommittee || '待識別'}
- 管理階層角色: \${context.managementRole || '待識別'}
- 會議頻率: \${context.meetingFrequency || '待確認'}
\${context.existingGovernance ? \`- 現有揭露: \${context.existingGovernance}\` : ''}

請以 JSON 格式回覆：
{
  "disclosure": {
    "governanceBody": {
      "name": "委員會名稱",
      "responsibilities": ["職責1"],
      "oversightMechanism": "監督機制"
    },
    "managementRole": {
      "position": "職稱",
      "responsibilities": ["職責1"],
      "reportingLine": "報告對象"
    },
    "skillsAndCompetencies": {
      "available": ["現有技能"],
      "developmentPlan": "發展計畫"
    },
    "integrationWithRiskManagement": "整合說明"
  },
  "draftText": "完整的治理揭露段落文字...",
  "complianceCheck": [
    {
      "requirement": "IFRS S1 要求項目",
      "addressed": true,
      "location": "在揭露中的位置"
    }
  ]
}`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

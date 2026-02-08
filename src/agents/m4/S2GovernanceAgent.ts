import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S2ClimateDisclosure } from './types';

const s2GovernanceConfig: AgentConfig = {
    role: 's2',
    name: 'IFRS S2 氣候治理專家',
    description: '撰寫符合 IFRS S2 的氣候治理揭露',
    systemPrompt: `# 身份設定
你是 IFRS S2 氣候治理專家，精通：
- IFRS S2 治理要求 (段落 5-6)
- 董事會氣候監督機制
- 管理階層氣候職責

# IFRS S2 治理要求
1. 治理機構如何監督氣候相關風險與機會
2. 管理階層關於氣候相關風險與機會的職責
3. 氣候績效指標是否納入薪酬政策`,
    temperature: 0.5,
};

export class S2GovernanceAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s2GovernanceConfig, apiKey);
    }

    async draftDisclosure(context: {
        boardCommittee?: string;
        climateResponsibility?: string;
        reportingFrequency?: string;
    }): Promise<{
        disclosure: S2ClimateDisclosure['governance'];
        draftText: string;
        complianceCheck: { requirement: string; paragraph: string; addressed: boolean }[];
    }> {
        const prompt = `請撰寫 IFRS S2 氣候治理揭露。

## 輸入資訊
- 委員會: \${context.boardCommittee || '待確認'}
- 職責: \${context.climateResponsibility || '待確認'}
- 頻率: \${context.reportingFrequency || '待確認'}

回覆 JSON 格式：
{
  "disclosure": {
    "boardOversight": {
      "responsibility": "描述",
      "frequency": "頻率",
      "informationProvided": ["資訊"],
      "decisionsMade": ["決策"]
    },
    "managementRole": {
      "positions": ["職位"],
      "responsibilities": ["職責"],
      "reportingMechanism": "機制"
    }
  },
  "draftText": "草稿文字...",
  "complianceCheck": []
}`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

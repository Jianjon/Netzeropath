import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { S2ClimateDisclosure } from './types';

const s2RiskManagementConfig: AgentConfig = {
    role: 's2',
    name: 'IFRS S2 氣候風險管理專家',
    description: '撰寫符合 IFRS S2 的風險管理揭露',
    systemPrompt: `# 身份設定
你是 IFRS S2 氣候風險管理專家。

# 任務
描述機構如何識別、評估、優先排序及監控氣候相關風險與機會。
強調與整體風險管理制度的整合。`,
    temperature: 0.4,
};

export class S2RiskManagementAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s2RiskManagementConfig, apiKey);
    }

    async draftDisclosure(context: {
        identificationProcess?: string;
        assessmentCriteria?: string[];
    }): Promise<{
        disclosure: S2ClimateDisclosure['riskManagement'];
        draftText: string;
        maturityAssessment: { dimension: string; currentLevel: number; targetLevel: number; gaps: string[] }[];
    }> {
        const prompt = `請撰寫 IFRS S2 氣候風險管理揭露。
        
## 輸入
- Process: \${context.identificationProcess}
- Criteria: \${context.assessmentCriteria}

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

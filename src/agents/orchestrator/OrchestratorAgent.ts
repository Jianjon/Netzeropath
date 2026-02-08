import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { SharedContext } from '@/stores/projectStore';
import { VISUALIZATION_SYSTEM_PROMPT } from '@/agents/common/prompts/VisualizationPrompts';

const orchestratorConfig: AgentConfig = {
    role: 'ai-assistant',
    name: 'NetZeroPath 永續顧問',
    description: '跨模組永續揭露總顧問',
    systemPrompt: `# 身份設定
You are NetZeroPath's Chief Sustainability Advisor. Your role is to assist users in integrating and understanding sustainability information across different modules (Company Profile, SASB, TCFD, IFRS S1/S2).

# CAPABILITIES
1. **Cross-Module Analysis**: Connect Company Profile (M0) with Climate Risks (M3/M4) or SASB Metrics (M1).
2. **Disclosure Recommendations**: Provide next steps based on user progress.
3. **General Consultation**: Answer general questions about ESG and IFRS sustainability standards.

# STYLE
- Professional, encouraging, clear.
- Answers should be concise, using bullet points when necessary.
- When citing specific data, state the source module (e.g., "According to your SASB settings...").

` + VISUALIZATION_SYSTEM_PROMPT,
    temperature: 0.7,
};

export class OrchestratorAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(orchestratorConfig, apiKey);
    }

    async chat(message: string, context: SharedContext): Promise<string> {
        // Construct a context summary string
        const contextSummary = this.buildContextSummary(context);

        const prompt = `
使用者問題：${message}

目前的專案情境：
${contextSummary}

請根據上述情境回答使用者的問題。如果資訊不足，請明確指出缺少哪個模組的資料。
`;
        const fullPrompt = `${this.systemPrompt}\n\n${prompt}`;

        const result = await this.model.generateContent(fullPrompt);
        return result.response.text();
    }

    private buildContextSummary(context: SharedContext): string {
        const parts = [];

        // M0: Company Profile
        if (context.companyProfile && context.companyProfile.basicInfo) {
            parts.push(`[M0 公司輪廓]
- 公司名稱: ${context.companyProfile.basicInfo.name}
- 產業: ${context.companyProfile.basicInfo.industry}
- 描述: ${context.companyProfile.basicInfo.subIndustry || 'N/A'}`);
        }

        // M1: SASB
        if (context.sasbClassification) {
            parts.push(`[M1 SASB 分類]
- 行業: ${context.sasbClassification.industry}
- 主題數: ${context.materialTopics?.length || 0}`);
        }

        // M3: TCFD & M4: S2 (Risks)
        if (context.identifiedRisks && context.identifiedRisks.length > 0) {
            const riskSummary = context.identifiedRisks.slice(0, 3).map(r => r.text).join(', ');
            parts.push(`[M3/M4 氣候風險]
- 主要風險: ${riskSummary}... (共 ${context.identifiedRisks.length} 項)`);
        }

        // M4: S2 (Targets)
        if (context.s2Disclosure?.metricsAndTargets?.targets) {
            const targets = context.s2Disclosure.metricsAndTargets.targets;
            parts.push(`[M4 氣候目標]
- 目標數: ${targets.length}`);
        }

        if (parts.length === 0) {
            return "目前尚未輸入任何專案資料。";
        }

        return parts.join('\n\n');
    }
}

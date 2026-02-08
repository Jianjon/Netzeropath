import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { AgentContext, AgentResponse } from '@/types';
import { VISUALIZATION_SYSTEM_PROMPT } from '@/agents/common/prompts/VisualizationPrompts';
import type { S2ClimateDisclosure } from './types';

const s2ReportWriterConfig: AgentConfig = {
    role: 's2',
    name: 'IFRS S2 報告撰寫專家',
    description: '生成完整的 IFRS S2 報告',
    systemPrompt: `# 身份設定
你是 IFRS S2 報告撰寫專家。

# 報告結構
1. 治理
2. 策略
3. 風險管理
4. 指標與目標
(包含必要的交叉參照與補充資訊)

` + VISUALIZATION_SYSTEM_PROMPT,
    temperature: 0.5,
};

export class S2ReportWriterAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s2ReportWriterConfig, apiKey);
    }

    async generateReport(disclosure: S2ClimateDisclosure): Promise<{
        reportStructure: { section: string; subsections: string[]; pageEstimate: number }[];
        executiveSummary: string;
        fullReport: { section: string; content: string }[];
        dataAppendix: { title: string; content: string }[];
    }> {
        const prompt = `請生成 IFRS S2 完整報告。

## Disclosure
\${JSON.stringify(disclosure)}

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }

    protected async processResponse(rawResponse: string, _context: AgentContext): Promise<AgentResponse> {
        try {
            const data = JSON.parse(rawResponse);
            return { success: true, content: rawResponse, structuredData: data };
        } catch {
            return { success: true, content: rawResponse };
        }
    }
}

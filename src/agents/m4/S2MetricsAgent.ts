import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { GHGInventory } from './types';

const s2MetricsConfig: AgentConfig = {
    role: 's2',
    name: 'IFRS S2 氣候指標專家',
    description: '建立符合 IFRS S2 的氣候指標框架',
    systemPrompt: `# 身份設定
你是 IFRS S2 氣候指標專家。

# IFRS S2 指標要求
- 溫室氣體排放 (範疇 1, 2, 3)
- 氣候相關轉型風險
- 氣候相關實體風險
- 氣候相關機會
- 資本配置
- 內部碳定價
- 薪酬`,
    temperature: 0.3,
};

export class S2MetricsAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s2MetricsConfig, apiKey);
    }

    async defineMetricsFramework(context: {
        ghgInventory?: Partial<GHGInventory>;
        industryCode: string;
        financialData?: { revenue: number; assets: number };
    }): Promise<{
        requiredMetrics: {
            category: string;
            metrics: { name: string; s2Reference: string; currentValue: unknown; unit: string; status: 'available' | 'partial' | 'missing' }[];
        }[];
        climatRelatedAssets: { riskType: 'transition' | 'physical'; assetCategory: string; amount: number; percentage: number }[];
        gapAnalysis: { missingData: string[]; qualityIssues: string[]; actionItems: string[] };
    }> {
        const prompt = `請建立 IFRS S2 氣候指標框架。

## Context
- Industry Code: \${context.industryCode}
- GHG: \${context.ghgInventory ? 'Available' : 'Missing'}

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

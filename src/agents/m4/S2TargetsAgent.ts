import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const s2TargetsConfig: AgentConfig = {
    role: 's2',
    name: 'IFRS S2 氣候目標專家',
    description: '設定符合 IFRS S2 的氣候目標',
    systemPrompt: `# 身份設定
你是氣候目標設定專家，精通 SBTi 與淨零承諾。

# 目標要素
- 指標
- 目標值 (絕對或強度)
- 時間範圍
- 基期
- 里程碑`,
    temperature: 0.4,
};

export class S2TargetsAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(s2TargetsConfig, apiKey);
    }

    async developTargets(context: {
        currentEmissions: { scope1: number; scope2: number; scope3: number };
        ambitionLevel: 'minimum-compliance' | 'industry-leader' | 'science-based' | 'net-zero';
    }): Promise<{
        recommendedTargets: {
            type: 'absolute' | 'intensity';
            metric: string;
            baselineYear: number;
            baselineValue: number;
            targetYear: number;
            targetValue: number;
            reductionPercentage: number;
            pathway: 'linear' | 'accelerated' | 'back-loaded';
            scientificBasis: string;
            sbtiAlignment: boolean;
        }[];
        interimMilestones: { year: number; expectedValue: number; keyActions: string[] }[];
        feasibilityAssessment: { target: string; feasibility: 'high' | 'medium' | 'low'; criticalSuccessFactors: string[]; potentialBarriers: string[] }[];
    }> {
        const prompt = `請設定氣候目標。

## Context
- Current Emissions: \${JSON.stringify(context.currentEmissions)}
- Ambition: \${context.ambitionLevel}

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

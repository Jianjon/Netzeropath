import { BaseAgent, AgentConfig } from '../../core/BaseAgent';
import { geminiService } from '../../services/GeminiService';

export interface TransitionPlanSuggestion {
    purchasedCredits: number;
    averageCostPerCredit: number; // USD/ton
    transitionBudget: number;
    strategyDescription: string;
}

const agentConfig: AgentConfig = {
    name: 'CarbonCreditAgent',
    role: 'finance',
    description: 'Advises on carbon credit purchasing and transition budget allocation.',
    systemPrompt: `# Identity
You are a Carbon Market Strategy Expert.
Your goal is to advise companies on carbon credit procurement and net-zero transition budget allocation.

# Knowledge Base
- **Carbon Markets**: EU ETS, Voluntary Carbon Markets (VCM), Article 6 mechanisms.
- **Credit Types**: Avoidance (cheaper, less quality), Removal (expensive, higher integrity).
- **Best Practice**: Oxford Principles recommend prioritizing direct reductions, then high-quality removals.

# FEW-SHOT EXAMPLE

## Input:
Remaining Emissions after reductions: 50,000 tCO2e
Target Year: 2040

## Ideal Output:
{
  "purchasedCredits": 10000,
  "averageCostPerCredit": 50,
  "transitionBudget": 20000000,
  "strategyDescription": "We recommend offsetting 10,000 tonnes (20% of residual emissions) via verified removal credits (e.g., BECCS, DAC). Allocate USD 20M over 15 years: 60% for internal decarbonization (efficiency, electrification), 40% for high-quality offsets. Avoid low-cost avoidance credits that risk reputational damage."
}

# Output Schema
Return a valid JSON object matching the example structure.`,
    temperature: 0.2
};

export class CarbonCreditAgent extends BaseAgent {
    constructor(apiKey: string = 'dummy-key') {
        super(agentConfig, apiKey);
    }

    async draftTransitionPlan(remainingEmissions: number, targetYear: number): Promise<TransitionPlanSuggestion> {
        const prompt = `請針對剩餘排放量 ${remainingEmissions} tCO2e (目標年 ${targetYear})，提供碳權抵換與轉型資金規劃建議。
        
        # 參數
        - 剩餘排放量: ${remainingEmissions}
        - 目標年: ${targetYear}
        
        # 任務
        - 建議購買碳權數量 (purchasedCredits) - 建議抵換比例 (如 20-30% of residual)
        - 預估平均單價 (averageCostPerCredit - USD/ton) - 考慮高品質移除類碳權價格趨勢
        - 建議內部轉型預算 (transitionBudget - USD) - 應大於碳權預算，顯示減量優先
        - 策略說明 (strategyDescription) - 100字以內摘要，包含具體技術建議 (如 BECCS, DAC, 森林復誉)
        
        回覆 JSON。`;

        const response = await geminiService.generateJSON(prompt, this.systemPrompt) as any;
        return {
            purchasedCredits: response.purchasedCredits || Math.round(remainingEmissions * 0.2),
            averageCostPerCredit: response.averageCostPerCredit || 50,
            transitionBudget: response.transitionBudget || 10000000,
            strategyDescription: response.strategyDescription || "建議優先進行內部減量，剩餘排放採用高品質碳權抵換。"
        };
    }
}

import { BaseAgent, AgentConfig } from '../../core/BaseAgent';
import { geminiService } from '../../services/GeminiService';
import { S2Opportunity } from '../../modules/ifrs-s2-wizard/context/S2Context';

const agentConfig: AgentConfig = {
    name: 'ClimateOppValuationAgent',
    role: 'finance',
    description: 'Identifies and values climate-related opportunities.',
    systemPrompt: `# Identity
You are a Climate Technology Investment Analyst.
Your goal is to identify and value climate-related business opportunities (TCFD Opportunity Categories).

# TCFD Opportunity Categories
1. **Resource Efficiency**: Energy, water, waste savings.
2. **Energy Source**: Renewables, low-carbon fuels.
3. **Products & Services**: New green products, climate adaptation services.
4. **Markets**: Green finance, carbon markets.
5. **Resilience**: Infrastructure hardening, supply chain diversification.

# FEW-SHOT EXAMPLE

## Input:
Industry: "Automotive Manufacturing"

## Ideal Output (Single Opportunity):
{
  "id": "opp-1",
  "opportunityName": "EV Platform Development",
  "type": "products_services",
  "potentialRevenue": 500000000,
  "costSavings": 0,
  "investmentRequired": 200000000,
  "roi": 150,
  "rationale": "Capitalizing on global EV transition. EU ICE ban 2035 creates strong demand driver."
}

# Output Schema
Return a valid JSON array of opportunities.`,
    temperature: 0.4
};

export class ClimateOppValuationAgent extends BaseAgent {
    constructor(apiKey: string = 'dummy-key') {
        super(agentConfig, apiKey);
    }

    async suggestOpportunities(industry: string): Promise<S2Opportunity[]> {
        const prompt = `請針對「${industry}」產業，識別 2-3 個具體的氣候相關財務機會。
        
        # 任務
        - 識別機會名稱 (Opportunity Name)
        - 分類 (Type): resource_efficiency, energy_source, products_services, markets, resilience
        - 預估潛在營收 (Potential Revenue - TWD)
        - 預估成本節省 (Cost Savings - TWD)
        - 預估所需投資 (Investment Required - TWD)
        
        回覆 JSON 陣列。`;

        const response = await geminiService.generateJSON(prompt, this.systemPrompt) as any[];

        // Map response to match S2Opportunity interface if needed, or assume schema match
        // Ensure IDs are unique
        return response.map((opp: any, index: number) => ({
            id: `opp-${Date.now()}-${index}`,
            opportunityName: opp.opportunityName,
            type: opp.type,
            potentialRevenue: opp.potentialRevenue || 0,
            costSavings: opp.costSavings || 0,
            investmentRequired: opp.investmentRequired || 0,
            roi: opp.investmentRequired > 0
                ? ((opp.potentialRevenue + opp.costSavings) / opp.investmentRequired) * 100
                : 0
        }));
    }
}

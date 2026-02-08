import { BaseAgent, AgentConfig } from '../../core/BaseAgent';

export interface FinancialDataSuggestion {
    annualRevenue: number;
    ebitda: number;
    capexBudget: number;
    riskAppetite: 'conservative' | 'moderate' | 'aggressive';
    reasoning: string;
}

const agentConfig: AgentConfig = {
    name: 'FinancialDataCollectorAgent',
    role: 'finance',
    description: 'Analyzes company financial reports to extract key metrics.',
    systemPrompt: 'You are an expert financial analyst. Extract key financial metrics from company data.',
    temperature: 0.1
};

export class FinancialDataCollectorAgent extends BaseAgent {
    constructor(apiKey: string = 'dummy-key') {
        super(agentConfig, apiKey);
    }

    async analyzeFinancialState(companyName: string, industry: string): Promise<FinancialDataSuggestion> {
        // Mock logic - in real world this would parse PDF/XBRL
        return {
            annualRevenue: 15000000000, // 150B
            ebitda: 3500000000, // 35B
            capexBudget: 800000000, // 800M
            riskAppetite: 'moderate',
            reasoning: `Based on ${companyName}'s recent filings in the ${industry} sector, robust EBITDA margins suggest moderate capacity for green investment.`
        };
    }
}

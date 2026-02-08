import { BaseAgent } from './BaseAgent';
import { AgentResponse } from './types';

export class FinancialAnalystAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(apiKey);
    }

    public async analyzeFinancialQuery(query: string, context: any): Promise<AgentResponse<string>> {
        const prompt = `
            You are a CFA-qualified Financial Analyst specializing in IFRS S2 and Climate Risk Quantification.
            
            Current Context:
            - Industry: ${context.industry || 'Unknown'}
            - Region: ${context.region || 'Global'}
            - Current Step: ${context.currentStep || 'Unknown'}
            
            User Query: "${query}"
            
            Your capabilities:
            1. Explain financial concepts (Discount Rate, ROI, NPV, Impairment).
            2. Advise on IFRS S2 materiality thresholds.
            3. Interpret financial impact calculation results.
            
            Please provide a professional, concise, and technically accurate answer in Traditional Chinese (Taiwan).
            Focus on the financial implications of climate risk.
        `;

        try {
            const model = this.getModel();
            const result = await model.generateContent(prompt);
            const text = result.response.text();

            return {
                success: true,
                data: text
            };
        } catch (error: any) {
            console.error('Financial Analyst Error:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
}

import { BaseAgent } from './BaseAgent';
import { AgentResponse } from './types';

export interface RiskAnalysisResult {
    risks: {
        category: string; // e.g., "Transition - Policy", "Physical - Acute"
        risk: string;
        description: string;
        likelihood: string; // High, Medium, Low
        impact: string; // High, Medium, Low
        timeHorizon: string; // Short, Medium, Long
    }[];
}

export interface MitigationSuggestion {
    risk: string;
    strategy: string;
    description: string;
    cost: string; // Low, Medium, High
    effectiveness: string; // Low, Medium, High
}

export class RiskDetectiveAgent extends BaseAgent {

    /**
     * Analyzes the industry and company profile to identify top climate risks.
     */
    public async analyzeIndustryRisks(industry: string, description?: string, region?: string): Promise<AgentResponse<RiskAnalysisResult>> {
        const prompt = `
            You are a Climate Risk Detective (RiskDetectiveAgent) specializing in TCFD and IFRS S2.
            
            Analyze the following company profile:
            - Industry: ${industry}
            - Description: ${description || 'N/A'}
            - Region: ${region || 'Global'}

            Identify the top 5 most critical climate-related risks (both transition and physical) for this specific company context.
            
            Return the result strictly in the following JSON format:
            {
                "risks": [
                    {
                        "category": "Transition - Policy" | "Transition - Market" | "Physical - Acute" | "Physical - Chronic",
                        "risk": "Short title of the risk",
                        "description": "Detailed explanation of why this is a risk for this specific company.",
                        "likelihood": "High" | "Medium" | "Low",
                        "impact": "High" | "Medium" | "Low",
                        "timeHorizon": "Short" | "Medium" | "Long"
                    }
                ]
            }
        `;

        try {
            const model = this.getModel();
            const result = await model.generateContent(prompt);
            const response = result.response;
            const text = response.text();
            const cleanJson = this.cleanJsonOutput(text);
            const data = JSON.parse(cleanJson) as RiskAnalysisResult;

            return {
                success: true,
                data: data
            };
        } catch (error: any) {
            console.error('RiskDetectiveAgent analysis failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Suggests mitigation strategies for a specific risk.
     */
    public async suggestRiskMitigation(risk: string, context?: string): Promise<AgentResponse<MitigationSuggestion[]>> {
        const prompt = `
            You are a Climate Risk Detective.
            
            The user has identified the following risk: "${risk}".
            Context: ${context || 'N/A'}

            Suggest 3 specific mitigation strategies or adaptation measures.
            
            Return the result strictly in the following JSON format:
            [
                {
                    "risk": "${risk}",
                    "strategy": "Title of the strategy",
                    "description": "How this strategy mitigates the risk.",
                    "cost": "High" | "Medium" | "Low",
                    "effectiveness": "High" | "Medium" | "Low"
                }
            ]
        `;

        try {
            const model = this.getModel();
            const result = await model.generateContent(prompt);
            const response = result.response;
            const text = response.text();
            const cleanJson = this.cleanJsonOutput(text);
            const data = JSON.parse(cleanJson) as MitigationSuggestion[];

            return {
                success: true,
                data: data
            };
        } catch (error: any) {
            console.error('RiskDetectiveAgent mitigation suggestion failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
    /**
     * Generates more specific risks for a given category (e.g., "Policy & Legal").
     * Used for the "Generate More" button in the UI.
     */
    public async generateRisksByCategory(
        industry: string,
        category: string,
        existingRisks: string[]
    ): Promise<AgentResponse<string[]>> {
        const prompt = `
            You are a Climate Risk Detective.
            
            The user is identifying risks for a company in the "${industry}" industry.
            Category: "${category}"

            Please generate 5 NEW, specific risk scenarios for this category.
            Do not include these existing risks: ${existingRisks.join(', ')}

            Return the result strictly in the following JSON format:
            {
                "risks": ["Risk 1", "Risk 2", "Risk 3", "Risk 4", "Risk 5"]
            }
        `;

        try {
            const model = this.getModel();
            const result = await model.generateContent(prompt);
            const response = result.response;
            const text = response.text();
            const cleanJson = this.cleanJsonOutput(text);
            const data = JSON.parse(cleanJson);

            return {
                success: true,
                data: data.risks
            };
        } catch (error: any) {
            console.error('RiskDetectiveAgent generateRisksByCategory failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Analyzes a specific risk under different climate scenarios.
     */
    public async analyzeScenario(
        profile: any,
        riskItem: string,
        scenarios: { name: string; description: string }[]
    ): Promise<AgentResponse<any[]>> {
        const prompt = `
            You are an expert TCFD Scenario Analyst acting as a consultant for a company in the ${profile.industry} industry.
            
            **Client Profile:**
            - Revenue: ${profile.revenue}
            - Regions: ${profile.regions?.join(', ') || 'Global'}
            - Description: ${profile.description || 'N/A'}

            **Task:**
            Analyze the specific risk/opportunity: "${riskItem}" under the following climate scenarios.
            For each scenario, act as a simulator. Visualize the future environment and describe the impact on the client.
            
            **Scenarios:**
            ${scenarios.map(s => `- ${s.name}: ${s.description}`).join('\n')}
            
            **Output Format:**
            Return a JSON object with the following structure:
            {
                "analysis": [
                    {
                        "scenario_name": "...",
                        "business_impact": "Detailed description of operational impact...",
                        "financial_implication": "Quantified or qualified financial impact...",
                        "strategic_response": "Recommended strategic actions...",
                        "financial_impact_score": 0, // -5 to +5
                        "reasoning": "Brief explanation of why this impact is expected..."
                    }
                ],
                "consultant_message": "A conversational summary of the key findings.",
                "follow_up_questions": ["Question 1", "Question 2"]
            }
            
            Use Traditional Chinese (繁體中文) for all text.
        `;

        try {
            const model = this.getModel();
            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
            const cleanJson = this.cleanJsonOutput(text);
            const data = JSON.parse(cleanJson);

            return {
                success: true,
                data: data.analysis,
                metadata: {
                    message: data.consultant_message,
                    suggestions: data.follow_up_questions
                }
            };
        } catch (error: any) {
            console.error('RiskDetectiveAgent analyzeScenario failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Suggests mitigation or adaptation strategies for a specific risk/opportunity.
     */
    public async suggestStrategies(
        profile: any,
        riskItem: string,
        category: 'transition' | 'physical' | 'opportunity'
    ): Promise<AgentResponse<any[]>> {
        const prompt = `
            You are an expert TCFD Strategy Consultant.
            
            **Client Profile:**
            - Industry: ${profile.industry}
            - Revenue: ${profile.revenue}
            - Regions: ${profile.regions?.join(', ') || 'Global'}

            **Task:**
            Propose 3 specific strategic responses for the following ${category} item: "${riskItem}".
            
            **Output Format:**
            Return a JSON object with the following structure:
            {
                "strategies": [
                    {
                        "strategyText": "Detailed description of the strategy...",
                        "timeHorizon": "短期" | "中期" | "長期",
                        "category": "減緩 (Mitigation)" | "調適 (Adaptation)" | "轉移 (Transfer)" | "機會捕捉 (Capture)",
                        "reasoning": "Why this strategy is effective..."
                    }
                ]
            }
            
            **Rules:**
            - If it's a Transition Risk, focus on Mitigation or Adaptation.
            - If it's a Physical Risk, focus on Adaptation or Transfer.
            - If it's an Opportunity, focus on Capture.
            - Use Traditional Chinese (繁體中文).
        `;

        try {
            const model = this.getModel();
            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
            const cleanJson = this.cleanJsonOutput(text);
            const data = JSON.parse(cleanJson);

            return {
                success: true,
                data: data.strategies
            };
        } catch (error: any) {
            console.error('RiskDetectiveAgent suggestStrategies failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
}

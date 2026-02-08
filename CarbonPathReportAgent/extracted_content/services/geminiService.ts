import { GoogleGenerativeAI } from '@google/generative-ai';
import {
    CompanyProfile,
    RiskAssessmentItem,
    ScenarioAnalysisResult,
    StrategyItem
} from '../types';
import { AIConfig } from '../config/aiConfig';

export type { CompanyProfile, RiskAssessmentItem, ScenarioAnalysisResult, StrategyItem };

export class GeminiService {
    private genAI: GoogleGenerativeAI;
    private model: any;
    private modelName: string = AIConfig.MODEL_NAME; // Using centralized model name

    constructor(apiKey: string) {
        // Use provided key or fallback from config
        const validKey = apiKey || AIConfig.getApiKey();
        this.genAI = new GoogleGenerativeAI(validKey);
        this.model = this.genAI.getGenerativeModel({ model: this.modelName });
    }

    private getModel() {
        return this.genAI.getGenerativeModel({ model: this.modelName });
    }

    private getSystemInstruction(role: string): string {
        return `You are an expert consultant specializing in TCFD (Task Force on Climate-related Financial Disclosures) and IFRS S2. 
        Your goal is to assist companies in preparing high-quality, compliant climate reports, focusing on the TCFD framework first.
        
        Key Principles:
        1. **TCFD Alignment**: Use terminology from TCFD (Governance, Strategy, Risk Management, Metrics & Targets).
        2. **Financial Materiality**: Focus on how climate issues affect the company's cash flows, access to finance, and cost of capital.
        3. **Specificity**: Avoid generic statements. Tailor advice to the company's industry, revenue size, and operating regions.
        4. **Language**: Output in Traditional Chinese (繁體中文) unless requested otherwise.
        5. **Format**: All data output must be valid JSON without Markdown formatting if requested as JSON.
        
        Current Role: ${role}`;
    }

    async generateRiskAssessment(profile: CompanyProfile): Promise<RiskAssessmentItem[]> {
        const prompt = `
        Analyze the climate-related risks and opportunities for the following company:
        - Industry: ${profile.industry}
        - Revenue: ${profile.revenue}
        - Regions: ${profile.regions.join(', ')}
        - Value Chain Focus: ${profile.valueChain.join(', ')}
        
        Identify the top 5-7 most material issues based on TCFD and IFRS S2 industry guidance.
        Classify them into Transition Risks (Policy/Legal, Technology, Market, Reputation), Physical Risks (Acute, Chronic), or Opportunities.
        
        Return a JSON array where each object has the following properties:
        - category: 'Transition Risk' | 'Physical Risk' | 'Opportunity'
        - subCategory: string
        - issue: string
        - description: string
        - likelihood: number (1-5)
        - impact: number (1-5)
        - timeHorizon: 'Short' | 'Medium' | 'Long'
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: {
                    responseMimeType: 'application/json',
                },
                systemInstruction: { role: 'system', parts: [{ text: this.getSystemInstruction('Risk Analyst') }] }
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            return JSON.parse(text) as RiskAssessmentItem[];
        } catch (error) {
            console.error('Error generating risk assessment:', error);
            throw error;
        }
    }

    async generateScenarioAnalysis(
        profile: CompanyProfile,
        issue: string,
        scenarios: { name: string; description: string }[]
    ): Promise<ScenarioAnalysisResult[]> {
        const prompt = `
        Perform a Climate Scenario Analysis for the issue: "${issue}".
        Company Context: ${profile.industry}, ${profile.regions.join(', ')}.
        
        Analyze under the following scenarios:
        ${scenarios.map(s => `- ${s.name}: ${s.description}`).join('\n')}
        
        For each scenario, return a JSON object with the following properties:
        - scenario_name: string
        - business_impact: string (Operational/Strategic changes)
        - financial_implication: string (Impact on Income Statement or Balance Sheet)
        - strategic_response: string (Actions to take)
        - financial_impact_score: number (-5 to +5)
        
        Return a JSON array of these objects.
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: {
                    responseMimeType: 'application/json',
                },
                systemInstruction: { role: 'system', parts: [{ text: this.getSystemInstruction('Scenario Planner') }] }
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            return JSON.parse(text) as ScenarioAnalysisResult[];
        } catch (error) {
            console.error('Error generating scenario analysis:', error);
            throw error;
        }
    }

    async generateStrategies(
        profile: CompanyProfile,
        analysisResults: ScenarioAnalysisResult[]
    ): Promise<StrategyItem[]> {
        const prompt = `
        Based on the scenario analysis results below, propose 3-5 strategic responses for the company (${profile.industry}).
        
        Analysis Results:
        ${JSON.stringify(analysisResults, null, 2)}
        
        Return a JSON array where each object has the following properties:
        - risk_opportunity: string
        - strategy_text: string
        - time_horizon: 'Short' | 'Medium' | 'Long'
        - category: 'Mitigation' | 'Adaptation' | 'Transfer' | 'Capture'
        - financial_implication: string
        - kpis: string[] (Array of strings)
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: {
                    responseMimeType: 'application/json',
                },
                systemInstruction: { role: 'system', parts: [{ text: this.getSystemInstruction('Strategy Consultant') }] }
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            return JSON.parse(text) as StrategyItem[];
        } catch (error) {
            console.error('Error generating strategies:', error);
            throw error;
        }
    }

    async generateReportDraft(
        section: 'Governance' | 'Strategy' | 'Risk Management' | 'Metrics and Targets',
        context: any
    ): Promise<string> {
        const prompt = `
        Draft the "${section}" section of the TCFD / IFRS S2 Climate-related Disclosure Report for the company.
        
        Context Data:
        ${JSON.stringify(context, null, 2)}
        
        Requirements:
        - Professional, formal tone suitable for an Annual Report.
        - Use TCFD specific disclosure recommendations for this section.
        - Format in Markdown.
        - In Traditional Chinese.
        `;

        try {
            const result = await AIConfig.generateContentWithRetry(
                this.genAI,
                {
                    contents: [{ role: 'user', parts: [{ text: prompt }] }],
                    generationConfig: { responseMimeType: 'text/plain' },
                    systemInstruction: { role: 'system', parts: [{ text: this.getSystemInstruction('Report Writer') }] }
                }
            );

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) throw new Error('No content generated');

            return text;
        } catch (error) {
            console.error('Error generating report draft:', error);
            throw error;
        }
    }
}

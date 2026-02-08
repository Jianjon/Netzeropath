import { BaseAgent } from './BaseAgent';
import { AgentResponse } from './types';

export interface ValidationResult {
    isValid: boolean;
    score: number; // 0-100
    issues: {
        severity: 'critical' | 'warning' | 'suggestion';
        message: string;
        suggestion?: string;
    }[];
}

export class ComplianceOfficerAgent extends BaseAgent {

    /**
     * Validates a specific section of the disclosure against TCFD/IFRS S2 requirements.
     */
    public async validateDisclosure(section: string, content: string): Promise<AgentResponse<ValidationResult>> {
        const prompt = `
            You are a Compliance Officer (ComplianceOfficerAgent) specializing in TCFD and IFRS S2 standards.
            
            Review the following content for the "${section}" section of a climate disclosure report.
            
            Content:
            "${content}"

            Evaluate it based on:
            1. Completeness (Does it cover key TCFD recommendations for this section?)
            2. Specificity (Is it specific to the company or generic?)
            3. Clarity (Is it unambiguous?)

            Return the result strictly in the following JSON format:
            {
                "isValid": boolean, // true if it passes a basic threshold (score > 60)
                "score": number, // 0-100
                "issues": [
                    {
                        "severity": "critical" | "warning" | "suggestion",
                        "message": "Description of the issue",
                        "suggestion": "How to fix it (optional)"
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
            const data = JSON.parse(cleanJson) as ValidationResult;

            return {
                success: true,
                data: data
            };
        } catch (error: any) {
            console.error('ComplianceOfficerAgent validation failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Checks for consistency between identified risks and proposed strategies.
     */
    public async checkConsistency(risks: string[], strategies: string[]): Promise<AgentResponse<ValidationResult>> {
        const prompt = `
            You are a Compliance Officer.
            
            Check for consistency between the identified risks and the proposed strategies.
            
            Risks:
            ${JSON.stringify(risks)}

            Strategies:
            ${JSON.stringify(strategies)}

            Are there any risks that lack a corresponding strategy? Are there strategies that don't address any listed risk?

            Return the result strictly in the following JSON format:
            {
                "isValid": boolean,
                "score": number,
                "issues": [
                    {
                        "severity": "critical" | "warning",
                        "message": "e.g., Risk 'Flooding' has no mitigation strategy.",
                        "suggestion": "e.g., Add a strategy for flood barriers."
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
            const data = JSON.parse(cleanJson) as ValidationResult;

            return {
                success: true,
                data: data
            };
        } catch (error: any) {
            console.error('ComplianceOfficerAgent consistency check failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
}

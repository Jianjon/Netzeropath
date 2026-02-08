import { BaseAgent } from './BaseAgent';
import { AgentResponse } from './types';

export interface RefinementResult {
    original: string;
    refined: string;
    changes: string[]; // List of key changes made
    tone: string; // e.g., "Professional", "Objective"
}

export class ContentEditorAgent extends BaseAgent {

    /**
     * Refines a draft text to match professional ESG reporting standards.
     */
    public async refineText(draft: string, tone: string = 'Professional and Objective'): Promise<AgentResponse<RefinementResult>> {
        const prompt = `
            You are a Content Editor (ContentEditorAgent) for a professional ESG/TCFD report.
            
            Refine the following draft text to be more "${tone}".
            Ensure it uses precise terminology, avoids greenwashing, and is concise.

            Draft:
            "${draft}"

            Return the result strictly in the following JSON format:
            {
                "original": "${draft.replace(/"/g, '\\"')}", // Escape quotes
                "refined": "The rewritten text...",
                "changes": [
                    "Changed 'good' to 'robust'",
                    "Removed subjective claim..."
                ],
                "tone": "${tone}"
            }
        `;

        try {
            const model = this.getModel();
            const result = await model.generateContent(prompt);
            const response = result.response;
            const text = response.text();
            const cleanJson = this.cleanJsonOutput(text);
            const data = JSON.parse(cleanJson) as RefinementResult;

            return {
                success: true,
                data: data
            };
        } catch (error: any) {
            console.error('ContentEditorAgent refinement failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
}


import { GoogleGenerativeAI } from '@google/generative-ai';

export abstract class BaseAgent {
    protected genAI: GoogleGenerativeAI;
    protected modelName: string = 'gemini-2.0-flash-exp'; // Default model

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
    }

    protected getModel() {
        return this.genAI.getGenerativeModel({ model: this.modelName });
    }

    protected cleanJsonOutput(text: string): string {
        // Remove markdown code blocks if present
        let clean = text.replace(/```json\n/g, '').replace(/```/g, '');
        // Find the first '{' and last '}'
        const start = clean.indexOf('{');
        const end = clean.lastIndexOf('}');
        if (start !== -1 && end !== -1) {
            clean = clean.substring(start, end + 1);
        }
        return clean;
    }
}

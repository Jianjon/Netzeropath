
import { GoogleGenerativeAI } from '@google/generative-ai';

export abstract class BaseAgent {
    protected genAI: GoogleGenerativeAI;
    protected modelName: string = 'gemini-2.0-flash'; // Verified working model

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
    }

    protected getModel() {
        return this.genAI.getGenerativeModel({ model: this.modelName });
    }

    protected cleanJsonOutput(text: string): string {
        // Remove markdown code blocks if present
        let clean = text.replace(/```json\n/g, '').replace(/```/g, '');

        // Find the first '{' or '[' and last '}' or ']'
        const firstOpenBrace = clean.indexOf('{');
        const firstOpenBracket = clean.indexOf('[');

        let start = -1;
        if (firstOpenBrace !== -1 && firstOpenBracket !== -1) {
            start = Math.min(firstOpenBrace, firstOpenBracket);
        } else {
            start = Math.max(firstOpenBrace, firstOpenBracket);
        }

        const lastCloseBrace = clean.lastIndexOf('}');
        const lastCloseBracket = clean.lastIndexOf(']');
        const end = Math.max(lastCloseBrace, lastCloseBracket);

        if (start !== -1 && end !== -1) {
            clean = clean.substring(start, end + 1);
        }
        return clean;
    }
}

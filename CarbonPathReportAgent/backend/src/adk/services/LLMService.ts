import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIConfig } from '../../config/aiConfig';

export class LLMService {
    private genAI: GoogleGenerativeAI;
    private model: any;

    constructor(apiKey?: string) {
        const validKey = apiKey || AIConfig.getApiKey();

        if (!validKey) {
            console.error('[LLMService] No API Key provided!');
            throw new Error('Missing Google API Key');
        }

        console.log(`[LLMService] ✅ API Key loaded successfully`);
        console.log(`[LLMService] Key length: ${validKey.length}`);

        this.genAI = new GoogleGenerativeAI(validKey);
        this.model = this.genAI.getGenerativeModel({ model: AIConfig.MODEL_NAME });
        console.log(`[LLMService] ✅ Model initialized: ${AIConfig.MODEL_NAME}`);
    }

    /**
     * Generates content based on a system prompt (manifesto) and a user message.
     */
    async generateResponse(
        systemPrompt: string,
        userMessage: string,
        context?: any
    ): Promise<string> {
        const contextStr = context ? `\nContext Data:\n${JSON.stringify(context, null, 2)}` : '';

        const fullPrompt = `
      ${systemPrompt}
      
      ${contextStr}
      
      User Request: ${userMessage}
    `;

        try {
            const result = await AIConfig.generateContentWithRetry(this.genAI, fullPrompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('[LLMService] Error generating response:', error);
            throw error;
        }
    }

    /**
     * Generates a structured JSON response.
     */
    async generateJSON(
        systemPrompt: string,
        userMessage: string,
        context?: any
    ): Promise<any> {
        const jsonPrompt = `
      ${systemPrompt}
      
      IMPORTANT: You must respond with valid JSON only. Do not include markdown formatting (like \`\`\`json).
      
      ${context ? `Context Data:\n${JSON.stringify(context, null, 2)}` : ''}
      
      User Request: ${userMessage}
    `;

        try {
            const result = await this.model.generateContent(jsonPrompt);
            const response = await result.response;
            let text = response.text();

            // Clean up markdown if present
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();

            return JSON.parse(text);
        } catch (error) {
            console.error('LLM JSON Generation Error:', error);
            throw error;
        }
    }
}

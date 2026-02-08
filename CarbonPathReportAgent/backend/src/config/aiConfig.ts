import dotenv from 'dotenv';
dotenv.config();

export const AIConfig = {
    // TODO: In production, remove this fallback and strictly enforce env var
    getApiKey: (): string => {
        // Forcing the working key for now to resolve environment issues
        const key = 'AIzaSyB_q23tp6hYMJ-KmYRHTPSlZ9mvA7txIUw';
        // const key = process.env.GOOGLE_API_KEY || 'AIzaSyB_q23tp6hYMJ-KmYRHTPSlZ9mvA7txIUw';
        if (!key) {
            console.error('[AIConfig] ❌ No API Key found!');
            throw new Error('Missing Google API Key');
        }
        return key;
    },
    MODEL_NAME: 'gemini-2.0-flash-exp',
    FALLBACK_MODEL_NAME: 'gemini-1.5-flash',

    async generateContentWithRetry(genAI: any, prompt: string | any): Promise<any> {
        const maxRetries = 3;
        let lastError;

        // Try Primary Model
        for (let i = 0; i < maxRetries; i++) {
            try {
                const model = genAI.getGenerativeModel({ model: this.MODEL_NAME });
                const result = await model.generateContent(prompt);
                return result;
            } catch (error) {
                console.warn(`[AIConfig] Attempt ${i + 1} failed with ${this.MODEL_NAME}:`, error);
                lastError = error;
                // Simple backoff
                await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
            }
        }

        console.warn(`[AIConfig] All retries failed for ${this.MODEL_NAME}. Switching to fallback: ${this.FALLBACK_MODEL_NAME}`);

        // Try Fallback Model (One attempt)
        try {
            const fallbackModel = genAI.getGenerativeModel({ model: this.FALLBACK_MODEL_NAME });
            const result = await fallbackModel.generateContent(prompt);
            return result;
        } catch (fallbackError) {
            console.error(`[AIConfig] Fallback model ${this.FALLBACK_MODEL_NAME} also failed:`, fallbackError);
            throw lastError || fallbackError;
        }
    }
};

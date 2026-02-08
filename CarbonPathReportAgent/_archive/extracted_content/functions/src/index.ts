import * as functions from 'firebase-functions';
import { GoogleGenerativeAI } from '@google/generative-ai';
import cors = require('cors');

const corsHandler = cors({ origin: true });

// 從 Firebase Functions config 讀取 API Key
const getApiKey = () => {
    return functions.config().gemini?.api_key || process.env.GEMINI_API_KEY;
};

export * from './financialAnalysis';

export const callGeminiAPI = functions.https.onRequest((request, response) => {
    corsHandler(request, response, async () => {
        try {
            const apiKey = getApiKey();

            if (!apiKey) {
                response.status(500).json({ error: 'API Key not configured' });
                return;
            }

            const { prompt, model = 'gemini-2.5-flash', responseMimeType } = request.body;

            if (!prompt) {
                response.status(400).json({ error: 'Prompt is required' });
                return;
            }

            const genAI = new GoogleGenerativeAI(apiKey);
            const generativeModel = genAI.getGenerativeModel({ model });

            const generationConfig: any = {};
            if (responseMimeType) {
                generationConfig.responseMimeType = responseMimeType;
            }

            const result = await generativeModel.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text || '';

            response.json({
                success: true,
                text,
                fullResponse: result.response
            });
        } catch (error: any) {
            console.error('Gemini API Error:', error);
            response.status(500).json({
                error: error.message || 'Failed to call Gemini API',
                details: error.toString()
            });
        }
    });
});

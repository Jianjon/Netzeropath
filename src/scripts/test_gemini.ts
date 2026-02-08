import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
import path from 'path';

// Load .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const apiKey = process.env.VITE_GOOGLE_API_KEY;

if (!apiKey) {
    console.error('Error: VITE_GOOGLE_API_KEY not found in .env.local');
    process.exit(1);
}

const MODEL_NAME = 'gemini-2.0-flash-exp'; // Testing with valid model

async function testGemini() {
    console.log(`Testing Gemini API with model: ${MODEL_NAME}`);
    console.log(`API Key present: ${!!apiKey}`);

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });

        const prompt = "Hello, are you working?";
        console.log(`Sending prompt: "${prompt}"`);

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log('Success! Response:', text);
    } catch (error: any) {
        console.error('API Error:', error.message);
        console.log('\n--- Troubleshooting ---');
        if (error.message.includes('404') || error.message.includes('not found')) {
            console.log(`Model "${MODEL_NAME}" not found. Try "gemini-1.5-flash" or "gemini-2.0-flash-exp".`);
        } else if (error.message.includes('403') || error.message.includes('API key')) {
            console.log('API Key invalid or lacks permissions.');
        }
    }
}

testGemini();

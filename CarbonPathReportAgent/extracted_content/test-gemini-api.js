
import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

// Manually load .env.local because dotenv doesn't load it by default
const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
    const envConfig = dotenv.parse(fs.readFileSync(envLocalPath));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
}

const apiKey = process.env.VITE_GOOGLE_API_KEY;

if (!apiKey) {
    console.error("❌ Error: VITE_GOOGLE_API_KEY not found in .env.local");
    process.exit(1);
}

console.log(`✅ Found API Key: ${apiKey.substring(0, 5)}...${apiKey.substring(apiKey.length - 5)}`);

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

async function test() {
    try {
        console.log("🚀 Testing Gemini API connection...");
        // List models to see what's available
        // Note: genAI.getGenerativeModel is for generation, not listing. 
        // We need to use the model to generate content, but if it fails, we can't list.
        // Actually, the SDK doesn't have a simple listModels on the instance.
        // Let's try a known stable model 'gemini-pro'
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Hello");
        const response = await result.response;
        console.log("✅ API Test Successful with gemini-2.0-flash!");
        console.log("🤖 Response:", response.text());
    } catch (error) {
        console.error("❌ API Test Failed:", error);
    }
}

test();

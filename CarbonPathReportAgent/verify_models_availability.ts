
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = 'AIzaSyDlbVAeyH1uKQn2EezjiRNK0LnngBx81zQ'; // User's key
const genAI = new GoogleGenerativeAI(apiKey);

async function testModel(modelName: string) {
    console.log(`Testing model: ${modelName}...`);
    try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('Hello, are you working? Reply with "Yes".');
        const response = await result.response;
        console.log(`✅ ${modelName} Success: ${response.text()}`);
        return true;
    } catch (error: any) {
        console.error(`❌ ${modelName} Failed:`, error.message);
        return false;
    }
}

async function run() {
    console.log('--- Verifying Model Access ---');
    await testModel('gemini-1.5-pro');
    await testModel('gemini-1.5-flash');
    await testModel('gemini-2.0-flash-exp');
}

run();

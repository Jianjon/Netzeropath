import { GoogleGenerativeAI } from '@google/generative-ai';

// Key from User Memory
const apiKey = "AIzaSyDlbVAeyH1uKQn2EezjiRNK0LnngBx81zQ";

console.log(`🔑 Testing Memory API Key: ${apiKey.substring(0, 10)}...`);

const genAI = new GoogleGenerativeAI(apiKey);

async function testModel(modelName: string, type: 'generate' | 'embed') {
    console.log(`\nTesting model: ${modelName} (${type})...`);
    try {
        const model = genAI.getGenerativeModel({ model: modelName });

        if (type === 'generate') {
            const result = await model.generateContent('Hello, are you working?');
            console.log(`✅ ${modelName} Success: ${result.response.text().substring(0, 50)}...`);
        } else {
            const result = await model.embedContent('Hello world');
            console.log(`✅ ${modelName} Success: Embedding generated (length: ${result.embedding.values.length})`);
        }
    } catch (error: any) {
        console.error(`❌ ${modelName} Failed:`);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Reason:', error.response.data?.error?.message || error.message);
        } else {
            console.error('   Error:', error.message);
        }
    }
}

async function runTests() {
    // Test Embedding Model (Used in RAG)
    await testModel('text-embedding-004', 'embed');

    // Test Stable Generation Model
    await testModel('gemini-1.5-flash', 'generate');

    // Test Experimental Generation Model (Used in RAGService)
    await testModel('gemini-2.0-flash-exp', 'generate');
}

runTests();

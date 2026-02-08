import { GoogleGenerativeAI } from '@google/generative-ai';

async function listModels() {
    const apiKey = 'AIzaSyDlbVAeyH1uKQn2EezjiRNK0LnngBx81zQ';
    console.log(`Using API Key: ${apiKey.substring(0, 5)}...`);

    const genAI = new GoogleGenerativeAI(apiKey);

    try {
        console.log('Fetching available models...');
        // Note: listModels is not directly exposed on the main class in some versions, 
        // but we can try to use a model to generate content to test validity if listModels isn't easy.
        // Actually, let's try a simple generation with a known stable model first.

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const result = await model.generateContent('Hello, are you working?');
        console.log('✅ Generation Success!');
        console.log('Response:', result.response.text());

        // Now try embedding
        const embedModel = genAI.getGenerativeModel({ model: 'text-embedding-004' });
        const embedResult = await embedModel.embedContent('Hello world');
        console.log('✅ Embedding Success!');
        console.log('Embedding length:', embedResult.embedding.values.length);

    } catch (error: any) {
        console.error('❌ API Error:', error.message);
        if (error.response) {
            console.error('Details:', JSON.stringify(error.response, null, 2));
        }
    }
}

listModels().catch(console.error);

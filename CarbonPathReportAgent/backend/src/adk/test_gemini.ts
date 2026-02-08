const { GoogleGenerativeAI } = require('@google/generative-ai');

async function test() {
    const key = 'AIzaSyCeVxTaLcbJNGIhtSLGVAUedB_tMdJWKm8';
    console.log('Testing Gemini API with key length:', key.length);

    const genAI = new GoogleGenerativeAI(key);
    try {
        // const result = await model.generateContent('Hello, are you working?');
        // const response = await result.response;
        // console.log('Response:', response.text());

        // List models
        // Note: listModels is on the GoogleGenerativeAI instance or via a specific manager?
        // Actually, looking at docs, it might not be directly exposed on the main class in this version?
        // Let's try a simple generation with 'gemini-1.0-pro' just in case.
        // Or better, let's try the exact string 'models/gemini-1.5-flash'

        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
        const result = await model.generateContent('Hello');
        console.log('Response:', (await result.response).text());

    } catch (error) {
        console.error('Error:', error);
    }
}

test();

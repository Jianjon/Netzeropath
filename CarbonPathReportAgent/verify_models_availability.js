
const { GoogleGenerativeAI } = require('@google/generative-ai');

const keys = [
    { name: 'User Memory Key', value: 'AIzaSyDlbVAeyH1uKQn2EezjiRNK0LnngBx81zQ' },
    { name: 'Hardcoded Key', value: 'AIzaSyB_q23tp6hYMJ-KmYRHTPSlZ9mvA7txIUw' }
];

async function testKey(keyObj) {
    console.log(`\n--- Testing Key: ${keyObj.name} (${keyObj.value.substring(0, 10)}...) ---`);
    const genAI = new GoogleGenerativeAI(keyObj.value);

    const models = ['gemini-1.5-pro', 'gemini-1.5-flash', 'gemini-2.0-flash-exp'];

    for (const modelName of models) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent('Hello, reply with "Yes".');
            const response = await result.response;
            console.log(`✅ ${modelName}: Success`);
        } catch (error) {
            console.log(`❌ ${modelName}: Failed - ${error.message.split('[')[0]}`); // Shorten error
        }
    }
}

async function run() {
    for (const key of keys) {
        await testKey(key);
    }
}

run();

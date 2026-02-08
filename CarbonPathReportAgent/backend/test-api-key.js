const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = 'AIzaSyB_q23tp6hYMJ-KmYRHTPSlZ9mvA7txIUw';
const genAI = new GoogleGenerativeAI(apiKey);

async function testKey() {
  console.log('Testing API Key...');
  console.log('Key length:', apiKey.length);
  
  // Test with different models
  const models = [
    'gemini-2.0-flash-exp',
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-pro'
  ];
  
  for (const modelName of models) {
    try {
      console.log(`\n--- Testing ${modelName} ---`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent('Say hello');
      const response = await result.response;
      console.log(`✅ ${modelName}: SUCCESS`);
      console.log('Response:', response.text().substring(0, 50));
      break; // If one works, stop
    } catch (error) {
      console.log(`❌ ${modelName}: ${error.message}`);
    }
  }
}

testKey();

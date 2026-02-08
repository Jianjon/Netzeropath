const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = 'AIzaSyB_q23tp6hYMJ-KmYRHTPSlZ9mvA7txIUw';
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

async function testJSON() {
  const systemPrompt = 'You are a helpful assistant.';
  const userMessage = 'Generate a simple JSON with name and age fields.';
  const context = { test: 'data' };
  
  const jsonPrompt = `
    ${systemPrompt}
    
    IMPORTANT: You must respond with valid JSON only. Do not include markdown formatting (like \`\`\`json).
    
    ${context ? `Context Data:\n${JSON.stringify(context, null, 2)}` : ''}
    
    User Request: ${userMessage}
  `;
  
  console.log('Testing JSON generation...');
  console.log('Prompt length:', jsonPrompt.length);
  
  try {
    const result = await model.generateContent(jsonPrompt);
    const response = await result.response;
    let text = response.text();
    console.log('\n✅ Raw response:', text);
    
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(text);
    console.log('✅ Parsed JSON:', parsed);
  } catch (error) {
    console.log('❌ Error:', error.message);
    console.log('Error details:', error);
  }
}

testJSON();

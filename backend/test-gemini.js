require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testGemini() {
    const apiKey = process.env.GEMINI_API_KEY;
    const modelName = "gemini-flash-latest";

    try {
        console.log(`Initializing Gemini with ${modelName}...`);
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: modelName });

        console.log('Sending a test prompt...');
        const result = await model.generateContent("Hello! Confirm you are working by saying 'System Online'.");
        const response = await result.response;
        console.log('Response:', response.text());
        console.log('\nSUCCESS: Your Gemini integration is ready!');
    } catch (error) {
        console.error('FAILED:', error.message);
    }
}

testGemini();

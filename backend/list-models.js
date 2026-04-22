require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
        console.error('ERROR: Please set a valid GEMINI_API_KEY in your .env file.');
        return;
    }

    try {
        console.log('Fetching available models for your API key...');
        const genAI = new GoogleGenerativeAI(apiKey);
        
        // Use the native fetch to call the list endpoint if the SDK doesn't expose it cleanly
        // or just try the standard SDK listModels if available in this version.
        // The @google/generative-ai SDK usually has model methods but listModels is a bit trickier.
        
        // Let's try the direct API call using fetch (since we already have node-fetch or similar in dependencies)
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data = await response.json();
        
        if (data.error) {
            console.error('API Error:', data.error.message);
            return;
        }

        console.log('Available Models:');
        if (data.models) {
            data.models.forEach(m => {
                console.log(`- ${m.name} (Methods: ${m.supportedGenerationMethods.join(', ')})`);
            });
        } else {
            console.log('No models found. This usually means the API key is invalid or not activated.');
        }

    } catch (error) {
        console.error('FAILED to list models:', error.message);
    }
}

listModels();

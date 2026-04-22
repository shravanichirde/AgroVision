const FormData = require('form-data');
const fetch = require('node-fetch'); // or use axios

async function predictDisease(imageBuffer, growthStage = 'growing') {
    const formData = new FormData();
    formData.append('file', imageBuffer, {
        filename: 'image.jpg',
        contentType: 'image/jpeg'
    });
    formData.append('growth_stage', growthStage);
    
    const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
        headers: formData.getHeaders()
    });
    
    return await response.json();
}

// Use it in your API endpoint
app.post('/api/analyze', async (req, res) => {
    const imageBuffer = req.file.buffer;
    const result = await predictDisease(imageBuffer, req.body.growth_stage);
    res.json(result);
});
const express = require('express');
const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const Prediction = require('../models/Prediction');

const router = express.Router();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ 
  model: "gemini-flash-latest",
  generationConfig: { responseMimeType: "application/json" }
});

// POST /api/predict
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image.' });
    }

    const { cropStage } = req.body;
    if (!cropStage || !['seed', 'growing', 'harvesting'].includes(cropStage)) {
      return res.status(400).json({ message: 'Valid crop stage is required (seed, growing, harvesting).' });
    }

    const imagePath = req.file.path;
    let mlResult;

    try {
      // Prepare image for Gemini
      const imageData = fs.readFileSync(imagePath);
      const imagePart = {
        inlineData: {
          data: imageData.toString("base64"),
          mimeType: req.file.mimetype,
        },
      };

      const prompt = `Analyze this plant image and identify any diseases. 
      The plant is at the "${cropStage}" stage.
      Return the result as a JSON object with these keys:
      - disease: The common name of the disease (or "Healthy" if no disease is found).
      - severity: "Low", "Medium", or "High" based on the infection level.
      - confidence: A number between 0 and 1 representing your certainty.
      - suggestions: An array of 3-5 specific actionable solutions or treatments.`;

      const result = await model.generateContent([prompt, imagePart]);
      const response = await result.response;
      const text = response.text();
      
      // Parse JSON response
      try {
        mlResult = JSON.parse(text);
      } catch (parseError) {
        // Fallback for non-json response (though responseMimeType: "application/json" should handle it)
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          mlResult = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("Could not parse AI response as JSON");
        }
      }
    } catch (aiError) {
      console.error('Gemini AI Error:', aiError.message);
      return res.status(503).json({ message: 'AI service is currently unavailable. Please check your API key.' });
    }

    // Save prediction
    const prediction = await Prediction.create({
      userId: req.userId,
      imagePath: `/uploads/${req.file.filename}`,
      cropStage,
      diseaseName: mlResult.disease || "Unknown",
      severity: mlResult.severity || "Low",
      confidence: mlResult.confidence || 0.8,
      suggestions: mlResult.suggestions || []
    });

    res.status(201).json({
      id: prediction._id,
      diseaseName: prediction.diseaseName,
      severity: prediction.severity,
      confidence: prediction.confidence,
      suggestions: prediction.suggestions,
      imagePath: prediction.imagePath,
      cropStage: prediction.cropStage,
      createdAt: prediction.createdAt
    });
  } catch (error) {
    if (error.message && error.message.includes('Invalid file type')) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

module.exports = router;

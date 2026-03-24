const express = require('express');
const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
const path = require('path');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const Prediction = require('../models/Prediction');

const router = express.Router();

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

    // Forward image to ML API
    const imagePath = req.file.path;
    const formData = new FormData();
    formData.append('file', fs.createReadStream(imagePath));
    formData.append('crop_stage', cropStage);

    let mlResult;
    try {
      const mlResponse = await axios.post(
        `${process.env.ML_API_URL}/predict`,
        formData,
        { headers: { ...formData.getHeaders() }, timeout: 30000 }
      );
      mlResult = mlResponse.data;
    } catch (mlError) {
      console.error('ML API Error:', mlError.message);
      return res.status(503).json({ message: 'AI service is currently unavailable. Please try again later.' });
    }

    // Save prediction
    const prediction = await Prediction.create({
      userId: req.userId,
      imagePath: `/uploads/${req.file.filename}`,
      cropStage,
      diseaseName: mlResult.disease,
      severity: mlResult.severity,
      confidence: mlResult.confidence,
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

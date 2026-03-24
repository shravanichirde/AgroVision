const express = require('express');
const path = require('path');
const auth = require('../middleware/auth');
const Prediction = require('../models/Prediction');
const generatePDF = require('../utils/pdfGenerator');

const router = express.Router();

// GET /api/report/:id - Generate PDF report for a prediction
router.get('/:id', auth, async (req, res) => {
  try {
    const prediction = await Prediction.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!prediction) {
      return res.status(404).json({ message: 'Prediction not found.' });
    }

    const pdfBuffer = await generatePDF(prediction);

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=agrovision-report-${prediction._id}.pdf`,
      'Content-Length': pdfBuffer.length
    });

    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

module.exports = router;

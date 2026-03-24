const express = require('express');
const auth = require('../middleware/auth');
const Prediction = require('../models/Prediction');

const router = express.Router();

// GET /api/history - Get all predictions for the user
router.get('/', auth, async (req, res) => {
  try {
    const predictions = await Prediction.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(predictions);
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// GET /api/history/:id - Get single prediction
router.get('/:id', auth, async (req, res) => {
  try {
    const prediction = await Prediction.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!prediction) {
      return res.status(404).json({ message: 'Prediction not found.' });
    }

    res.json(prediction);
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// DELETE /api/history/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const prediction = await Prediction.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!prediction) {
      return res.status(404).json({ message: 'Prediction not found.' });
    }

    res.json({ message: 'Prediction deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

module.exports = router;

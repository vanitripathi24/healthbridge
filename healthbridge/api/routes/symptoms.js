// ==========================================
// SYMPTOMS ROUTE — api/routes/symptoms.js
// POST /api/symptoms/analyze
// ==========================================

const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

/**
 * POST /api/symptoms/analyze
 * Body: { symptoms: string, location?: { lat, lng } }
 * Returns: { triage, conditions, advice, specialists }
 */
router.post('/analyze', async (req, res) => {
  try {
    const { symptoms, location } = req.body;

    if (!symptoms || typeof symptoms !== 'string') {
      return res.status(400).json({ error: 'symptoms field is required and must be a string' });
    }

    if (symptoms.trim().length < 5) {
      return res.status(400).json({ error: 'Please describe your symptoms in more detail' });
    }

    const result = await aiService.analyzeSymptoms(symptoms, location);
    res.json(result);

  } catch (err) {
    console.error('Symptom analysis error:', err.message);
    res.status(500).json({ error: 'Analysis failed', message: err.message });
  }
});

module.exports = router;

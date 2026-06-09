// ==========================================
// DOCTORS ROUTE — api/routes/doctors.js
// GET /api/doctors/nearby
// ==========================================

const express = require('express');
const router = express.Router();
const mapsService = require('../services/mapsService');

/**
 * GET /api/doctors/nearby
 * Query: lat, lng, specialty, radius (optional, default 5000m)
 * Returns: { doctors: [...] }
 */
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, specialty, radius = 5000 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'lat and lng are required query parameters' });
    }

    const location = {
      lat: parseFloat(lat),
      lng: parseFloat(lng)
    };

    const doctors = await mapsService.findNearbyDoctors(
      location,
      specialty || 'doctor',
      parseInt(radius)
    );

    res.json({ doctors, location, specialty });

  } catch (err) {
    console.error('Doctors fetch error:', err.message);
    res.status(500).json({ error: 'Could not fetch nearby doctors', message: err.message });
  }
});

module.exports = router;

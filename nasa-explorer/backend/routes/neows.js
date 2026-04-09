const express = require('express');
const { nasaRequest } = require('../utils/nasaClient');

const router = express.Router();

/**
 * GET /api/neows/feed
 * Fetch near-Earth objects for a date range (max 7 days)
 */
router.get('/feed', async (req, res, next) => {
  try {
    let { start_date, end_date } = req.query;

    if (!start_date) {
      const today = new Date();
      start_date = today.toISOString().split('T')[0];
    }

    if (!end_date) {
      const end = new Date(start_date);
      end.setDate(end.getDate() + 6);
      end_date = end.toISOString().split('T')[0];
    }

    // Validate date range (NASA API allows max 7 days)
    const diff = (new Date(end_date) - new Date(start_date)) / (1000 * 60 * 60 * 24);
    if (diff > 7) {
      return res.status(400).json({ error: 'Date range cannot exceed 7 days' });
    }

    const data = await nasaRequest('/neo/rest/v1/feed', { start_date, end_date });

    // Flatten and enrich NEO data for easier frontend consumption
    const allNeos = [];
    Object.entries(data.near_earth_objects || {}).forEach(([date, neos]) => {
      neos.forEach(neo => {
        allNeos.push({
          id: neo.id,
          name: neo.name,
          date,
          is_potentially_hazardous: neo.is_potentially_hazardous_asteroid,
          diameter_min_km: neo.estimated_diameter?.kilometers?.estimated_diameter_min,
          diameter_max_km: neo.estimated_diameter?.kilometers?.estimated_diameter_max,
          close_approach_date: neo.close_approach_data?.[0]?.close_approach_date,
          miss_distance_km: parseFloat(neo.close_approach_data?.[0]?.miss_distance?.kilometers),
          relative_velocity_kmh: parseFloat(neo.close_approach_data?.[0]?.relative_velocity?.kilometers_per_hour),
          nasa_jpl_url: neo.nasa_jpl_url,
        });
      });
    });

    allNeos.sort((a, b) => a.miss_distance_km - b.miss_distance_km);

    res.json({
      element_count: data.element_count,
      start_date,
      end_date,
      neos: allNeos,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/neows/stats
 * Fetch overall NEO stats
 */
router.get('/stats', async (req, res, next) => {
  try {
    const data = await nasaRequest('/neo/rest/v1/stats');
    res.json(data);
  } catch (err) {
    next(err);
  }
});

module.exports = router;

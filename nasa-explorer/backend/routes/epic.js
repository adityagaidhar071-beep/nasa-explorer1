const express = require('express');
const { nasaRequest } = require('../utils/nasaClient');

const router = express.Router();

/**
 * GET /api/epic/latest
 * Fetch latest EPIC Earth images
 */
router.get('/latest', async (req, res, next) => {
  try {
    const { type = 'natural' } = req.query;
    const validTypes = ['natural', 'enhanced'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({ error: 'Type must be natural or enhanced' });
    }

    const data = await nasaRequest(`/EPIC/api/${type}/images`);
    const images = (Array.isArray(data) ? data : []).slice(0, 12).map(img => {
      const date = img.date.split(' ')[0].replace(/-/g, '/');
      return {
        identifier: img.identifier,
        caption: img.caption,
        date: img.date,
        centroid_coordinates: img.centroid_coordinates,
        image_url: `https://epic.gsfc.nasa.gov/archive/${type}/${date}/png/${img.image}.png`,
        thumb_url: `https://epic.gsfc.nasa.gov/archive/${type}/${date}/thumbs/${img.image}.jpg`,
      };
    });

    res.json(images);
  } catch (err) {
    next(err);
  }
});

module.exports = router;

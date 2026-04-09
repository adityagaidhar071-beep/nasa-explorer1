const express = require('express');
const { nasaRequest } = require('../utils/nasaClient');

const router = express.Router();

const VALID_ROVERS = ['curiosity', 'opportunity', 'spirit', 'perseverance'];
const VALID_CAMERAS = {
  curiosity: ['fhaz', 'rhaz', 'mast', 'chemcam', 'mahli', 'mardi', 'navcam'],
  opportunity: ['fhaz', 'rhaz', 'navcam', 'pancam', 'minites'],
  spirit: ['fhaz', 'rhaz', 'navcam', 'pancam', 'minites'],
  perseverance: ['edl_rucam', 'edl_rdcam', 'edl_ddcam', 'edl_pucam1', 'edl_pucam2', 'navcam_left', 'navcam_right', 'mcz_right', 'mcz_left', 'front_hazcam_left_a', 'front_hazcam_right_a', 'rear_hazcam_left', 'rear_hazcam_right', 'skycam', 'sherloc_watson'],
};

/**
 * GET /api/mars/photos
 * Fetch Mars rover photos
 */
router.get('/photos', async (req, res, next) => {
  try {
    let { rover = 'curiosity', sol, earth_date, camera, page = 1 } = req.query;

    rover = rover.toLowerCase();
    if (!VALID_ROVERS.includes(rover)) {
      return res.status(400).json({ error: `Invalid rover. Must be one of: ${VALID_ROVERS.join(', ')}` });
    }

    const params = { page: parseInt(page) };
    if (sol !== undefined) params.sol = parseInt(sol);
    else if (earth_date) params.earth_date = earth_date;
    else params.sol = 1000; // default

    if (camera) params.camera = camera.toLowerCase();

    const data = await nasaRequest(`/mars-photos/api/v1/rovers/${rover}/photos`, params);
    res.json({
      photos: data.photos || [],
      rover,
      total: data.photos?.length || 0,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/mars/rovers
 * Fetch info about all rovers
 */
router.get('/rovers', async (req, res, next) => {
  try {
    const data = await nasaRequest('/mars-photos/api/v1/rovers');
    res.json(data.rovers || []);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/mars/manifest/:rover
 * Fetch mission manifest for a rover
 */
router.get('/manifest/:rover', async (req, res, next) => {
  try {
    const rover = req.params.rover.toLowerCase();
    if (!VALID_ROVERS.includes(rover)) {
      return res.status(400).json({ error: 'Invalid rover name' });
    }
    const data = await nasaRequest(`/mars-photos/api/v1/manifests/${rover}`);
    res.json(data.photo_manifest || {});
  } catch (err) {
    next(err);
  }
});

module.exports = router;

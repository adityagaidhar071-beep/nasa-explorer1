const express = require('express');
const { nasaRequest } = require('../utils/nasaClient');

const router = express.Router();

/**
 * GET /api/apod
 * Fetch Astronomy Picture of the Day
 * Query params: date (YYYY-MM-DD), count (number), start_date, end_date
 */
router.get('/', async (req, res, next) => {
  try {
    const { date, count, start_date, end_date } = req.query;
    const params = {};

    if (date) params.date = date;
    if (count) params.count = Math.min(parseInt(count), 10); // cap at 10
    if (start_date) params.start_date = start_date;
    if (end_date) params.end_date = end_date;
    if (!date && !count && !start_date) params.thumbs = true;

    const data = await nasaRequest('/planetary/apod', params);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/apod/gallery
 * Fetch last 9 APODs for gallery display
 */
router.get('/gallery', async (req, res, next) => {
  try {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 8);

    const data = await nasaRequest('/planetary/apod', {
      start_date: startDate.toISOString().split('T')[0],
      end_date: endDate.toISOString().split('T')[0],
      thumbs: true,
    });

    res.json(Array.isArray(data) ? data.reverse() : [data]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;

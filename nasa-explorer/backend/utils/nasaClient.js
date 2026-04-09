const axios = require('axios');

const NASA_API_KEY = process.env.NASA_API_KEY || 'DEMO_KEY';
const NASA_BASE_URL = 'https://api.nasa.gov';

const nasaClient = axios.create({
  baseURL: NASA_BASE_URL,
  timeout: 10000,
});

/**
 * Make a request to the NASA API
 * @param {string} endpoint - API endpoint path
 * @param {object} params - Query parameters
 * @returns {Promise} Axios response
 */
const nasaRequest = async (endpoint, params = {}) => {
  try {
    const response = await nasaClient.get(endpoint, {
      params: { api_key: NASA_API_KEY, ...params },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      const err = new Error(error.response.data?.error?.message || 'NASA API error');
      err.status = error.response.status;
      throw err;
    }
    if (error.code === 'ECONNABORTED') {
      const err = new Error('NASA API request timed out');
      err.status = 504;
      throw err;
    }
    throw error;
  }
};

module.exports = { nasaRequest };

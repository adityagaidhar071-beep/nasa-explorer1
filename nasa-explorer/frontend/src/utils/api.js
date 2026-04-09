import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  timeout: 15000,
});

// Response interceptor for error normalisation
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export const apodApi = {
  getToday: () => api.get('/apod'),
  getGallery: () => api.get('/apod/gallery'),
  getByDate: (date) => api.get('/apod', { params: { date } }),
};

export const marsApi = {
  getPhotos: (params) => api.get('/mars/photos', { params }),
  getRovers: () => api.get('/mars/rovers'),
  getManifest: (rover) => api.get(`/mars/manifest/${rover}`),
};

export const neowsApi = {
  getFeed: (start_date, end_date) => api.get('/neows/feed', { params: { start_date, end_date } }),
  getStats: () => api.get('/neows/stats'),
};

export const epicApi = {
  getLatest: (type = 'natural') => api.get('/epic/latest', { params: { type } }),
};

export default api;

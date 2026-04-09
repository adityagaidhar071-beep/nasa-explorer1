const request = require('supertest');
const app = require('../server');

describe('Health Check', () => {
  it('GET /health returns 200', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
  });
});

describe('404 Handler', () => {
  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/api/unknown-route');
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});

describe('APOD Route', () => {
  it('GET /api/apod responds', async () => {
    const res = await request(app).get('/api/apod');
    expect([200, 429, 500, 503]).toContain(res.statusCode);
  });
});

describe('NeoWs Route', () => {
  it('GET /api/neows/feed with valid params', async () => {
    const res = await request(app).get('/api/neows/feed?start_date=2024-01-01&end_date=2024-01-07');
    expect([200, 429, 500, 503]).toContain(res.statusCode);
  });

  it('returns 400 for date range > 7 days', async () => {
    const res = await request(app).get('/api/neows/feed?start_date=2024-01-01&end_date=2024-01-15');
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/7 days/);
  });
});

describe('Mars Route', () => {
  it('returns 400 for invalid rover', async () => {
    const res = await request(app).get('/api/mars/photos?rover=invalid');
    expect(res.statusCode).toBe(400);
  });
});

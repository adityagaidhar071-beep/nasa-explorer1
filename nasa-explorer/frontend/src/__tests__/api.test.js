// src/__tests__/api.test.js
import axios from 'axios';

jest.mock('axios');

const mockApiResponse = (data) => {
  axios.create.mockReturnValue({
    get: jest.fn().mockResolvedValue({ data }),
    interceptors: {
      response: { use: jest.fn() },
    },
  });
};

describe('API utility', () => {
  it('should be importable', () => {
    expect(() => require('../utils/api')).not.toThrow();
  });
});

describe('useFetch hook', () => {
  it('should be importable', () => {
    expect(() => require('../hooks/useFetch')).not.toThrow();
  });
});

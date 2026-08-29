import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth endpoints
export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
};

// Machinery endpoints
export const machineryAPI = {
  addMachinery: (formData) =>
    api.post('/api/machinery', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getAllMachinery: (categoryId) =>
    api.get('/api/machinery', { params: { categoryId } }),
  getMachineryByCategory: (categoryId) =>
    api.get(`/api/machinery/category/${categoryId}`),
  getMachineryCount: () => api.get('/api/machinery/count'),
  getCategories: () => api.get('/api/machinery/categories'),
  getUserMachineries: () => api.get('/api/machinery/my-machineries'),
  deleteMachinery: (machineryId) => api.delete(`/api/machinery/${machineryId}`),
};

// Rental endpoints
export const rentalAPI = {
  createRental: (data) => api.post('/api/rentals', data),
  getUserRentals: () => api.get('/api/rentals'),
  completeRental: (rentalId) => api.put(`/api/rentals/complete/${rentalId}`),
};

// Health check
export const healthCheck = () => api.get('/api/health');

export default api;

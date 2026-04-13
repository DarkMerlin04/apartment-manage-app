import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authService = {
  register: (email, password, firstName, lastName) =>
    api.post('/auth/register', { email, password, firstName, lastName }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  logout: () =>
    api.post('/auth/logout'),
};

// Properties endpoints
export const propertyService = {
  getProperties: () =>
    api.get('/properties'),
  getPropertyById: (id) =>
    api.get(`/properties/${id}`),
};

// Leases endpoints
export const leaseService = {
  getLeases: () =>
    api.get('/leases'),
  getLeaseById: (id) =>
    api.get(`/leases/${id}`),
};

// Payments endpoints
export const paymentService = {
  getPayments: () =>
    api.get('/payments'),
  getPaymentById: (id) =>
    api.get(`/payments/${id}`),
};

// Maintenance requests endpoints
export const maintenanceService = {
  getRequests: () =>
    api.get('/maintenance-requests'),
  getRequestById: (id) =>
    api.get(`/maintenance-requests/${id}`),
  createRequest: (propertyId, description) =>
    api.post('/maintenance-requests', { propertyId, description }),
};

export default api;

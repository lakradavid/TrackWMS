import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile')
};

export const warehouses = {
  create: (data) => api.post('/warehouses', data),
  getAll: () => api.get('/warehouses'),
  getById: (id) => api.get(`/warehouses/${id}`),
  update: (id, data) => api.put(`/warehouses/${id}`, data),
  delete: (id) => api.delete(`/warehouses/${id}`)
};

export const inventory = {
  createProduct: (data) => api.post('/inventory/products', data),
  getAll: () => api.get('/inventory'),
  stockIn: (data) => api.put('/inventory/stock-in', data),
  stockOut: (data) => api.put('/inventory/stock-out', data),
  getLowStock: (threshold) => api.get(`/inventory/low-stock?threshold=${threshold}`)
};

export const orders = {
  create: (data) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  update: (id, data) => api.put(`/orders/${id}`, data),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  delete: (id) => api.delete(`/orders/${id}`)
};

export const suppliers = {
  create: (data) => api.post('/suppliers', data),
  getAll: () => api.get('/suppliers'),
  getById: (id) => api.get(`/suppliers/${id}`),
  update: (id, data) => api.put(`/suppliers/${id}`, data),
  delete: (id) => api.delete(`/suppliers/${id}`)
};

export const analytics = {
  getGlobal: () => api.get('/analytics/global'),
  getWarehouse: (id) => api.get(`/analytics/warehouse/${id}`),
  getTransactions: () => api.get('/analytics/transactions')
};

export const users = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`)
};

export const products = {
  delete: (id) => api.delete(`/inventory/products/${id}`),
  getById: (id) => api.get(`/inventory/products/${id}`),
  update: (id, data) => api.put(`/inventory/products/${id}`, data),
  updateQuality: (id, data) => api.patch(`/inventory/products/${id}/quality`, data)
};

export default api;

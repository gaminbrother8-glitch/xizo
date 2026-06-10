import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://your-api-url:5000';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('userToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  userRegister: (data) => api.post('/api/auth/user/register', data),
  userLogin: (data) => api.post('/api/auth/user/login', data),
  captainRegister: (data) => api.post('/api/auth/captain/register', data),
  captainLogin: (data) => api.post('/api/auth/captain/login', data),
};

// Rides APIs
export const ridesAPI = {
  requestRide: (data) => api.post('/api/rides/request', data),
  getRides: () => api.get('/api/rides'),
  getLiveRides: () => api.get('/api/rides/live'),
  acceptRide: (id) => api.put(`/api/rides/${id}/accept`),
  completeRide: (id, data) => api.put(`/api/rides/${id}/complete`, data),
  cancelRide: (id) => api.put(`/api/rides/${id}/cancel`),
};

// Captains APIs
export const captainsAPI = {
  getOnlineCaptains: () => api.get('/api/captains/online'),
  getCaptainProfile: (id) => api.get(`/api/captains/${id}`),
  updateLocation: (id, data) => api.put(`/api/captains/${id}/location`, data),
  toggleStatus: (id) => api.put(`/api/captains/${id}/toggle-status`),
};

// Users APIs
export const usersAPI = {
  getUserProfile: (id) => api.get(`/api/users/${id}`),
  updateProfile: (id, data) => api.put(`/api/users/${id}`, data),
  addWalletBalance: (id, data) => api.put(`/api/users/${id}/wallet`, data),
};

export default api;

import api from './api';

export const userService = {
  register: (formData) => api.post('/users/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  login: (credentials) => api.post('/users/login', credentials),
  
  logout: () => api.post('/users/logout'),
  
  getCurrentUser: () => api.get('/users/current-user'),
  
  getUserChannelProfile: (username) => api.get(`/users/c/${username}`),
  
  getWatchHistory: () => api.get('/users/history'),
  
  updateAccountDetails: (data) => api.patch('/users/update-account', data),
  
  updateAvatar: (formData) => api.patch('/users/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  updateCoverImage: (formData) => api.patch('/users/cover-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  changePassword: (data) => api.post('/users/change-password', data),
  
  checkUsername: (username) => api.post('/users/check-username', { username }),
  
  checkEmail: (email) => api.post('/users/check-username', { username: email }),
};

import api from './api';

export const videoService = {
  getAllVideos: (params) => api.get('/videos', { params }),
  
  getVideoById: (videoId) => api.get(`/videos/${videoId}`),
  
  uploadVideo: (formData) => api.post('/videos', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  updateVideo: (videoId, data) => api.patch(`/videos/${videoId}`, data),
  
  deleteVideo: (videoId) => api.delete(`/videos/${videoId}`),
  
  togglePublishStatus: (videoId) => api.patch(`/videos/toggle/publish/${videoId}`),
};

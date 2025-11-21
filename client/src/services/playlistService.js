import api from './api';

export const playlistService = {
  createPlaylist: (data) => api.post('/playlist', data),
  
  getUserPlaylists: (userId) => api.get(`/playlist/user/${userId}`),
  
  getPlaylistById: (playlistId) => api.get(`/playlist/${playlistId}`),
  
  addVideoToPlaylist: (playlistId, videoId) => api.patch(`/playlist/add/${videoId}/${playlistId}`),
  
  removeVideoFromPlaylist: (playlistId, videoId) => api.patch(`/playlist/remove/${videoId}/${playlistId}`),
  
  deletePlaylist: (playlistId) => api.delete(`/playlist/${playlistId}`),
  
  updatePlaylist: (playlistId, data) => api.patch(`/playlist/${playlistId}`, data),
};

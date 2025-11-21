import api from './api';

export const subscriptionService = {
  toggleSubscription: (channelId) => api.post(`/subscriptions/c/${channelId}`),
  
  getUserChannelSubscribers: (channelId) => api.get(`/subscriptions/c/${channelId}`),
  
  getSubscribedChannels: (subscriberId) => api.get(`/subscriptions/u/${subscriberId}`),
};

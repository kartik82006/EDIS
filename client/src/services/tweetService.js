import api from './api';

export const tweetService = {
  createTweet: (content) => api.post('/tweets', { content }),
  
  getUserTweets: (userId) => api.get(`/tweets/user/${userId}`),
  
  updateTweet: (tweetId, content) => api.patch(`/tweets/${tweetId}`, { content }),
  
  deleteTweet: (tweetId) => api.delete(`/tweets/${tweetId}`),
};

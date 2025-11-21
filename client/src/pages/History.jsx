import { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import VideoList from '../components/Video/VideoList';
import { VideoListSkeleton } from '../components/Loading/VideoCardSkeleton';

const History = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await userService.getWatchHistory();
      const historyData = response.data?.data || [];
      setVideos(Array.isArray(historyData) ? historyData : []);
    } catch (error) {
      console.error('Failed to fetch watch history:', error);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="h-10 w-64 bg-gray-800 rounded mb-8 animate-pulse" />
        <VideoListSkeleton count={8} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 animate-fadeIn">
      <h1 className="text-3xl font-bold mb-8 text-white">Watch History</h1>

      {videos.length === 0 ? (
        <div className="bg-gradient-to-br from-[#1f1f1f] via-[#181818] to-[#1f1f1f] rounded-2xl border-2 border-dashed border-[#3a3a3a] p-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="text-6xl mb-6 animate-pulse">🕒</div>
            <h2 className="text-2xl font-bold text-white mb-4">No Watch History Yet</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Videos you watch will appear here. Start exploring and discover amazing content!
            </p>
            <a 
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-all hover:scale-105 shadow-lg shadow-red-600/30 no-underline"
            >
              <span>🎬</span>
              Explore Videos
            </a>
          </div>
        </div>
      ) : (
        <VideoList videos={videos} loading={false} />
      )}
    </div>
  );
};

export default History;

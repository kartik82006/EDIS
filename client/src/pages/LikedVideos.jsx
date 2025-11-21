import { useState, useEffect } from 'react';
import { likeService } from '../services/likeService';
import VideoList from '../components/Video/VideoList';
import { VideoListSkeleton } from '../components/Loading/VideoCardSkeleton';

const LikedVideos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLikedVideos();
  }, []);

  const fetchLikedVideos = async () => {
    setLoading(true);
    try {
      const response = await likeService.getLikedVideos();
      const likedData = response.data?.data || [];
      setVideos(Array.isArray(likedData) ? likedData : []);
    } catch (error) {
      console.error('Failed to fetch liked videos:', error);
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
      <h1 className="text-3xl font-bold mb-8 text-white">Liked Videos</h1>

      {videos.length === 0 ? (
        <div className="bg-gradient-to-br from-[#1f1f1f] via-[#181818] to-[#1f1f1f] rounded-2xl border-2 border-dashed border-[#3a3a3a] p-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="text-6xl mb-6 animate-pulse">💖</div>
            <h2 className="text-2xl font-bold text-white mb-4">No Liked Videos</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Videos you like will be saved here. Show some love to your favorite creators!
            </p>
            <a 
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-all hover:scale-105 shadow-lg shadow-red-600/30 no-underline"
            >
              <span>❤️</span>
              Discover Content
            </a>
          </div>
        </div>
      ) : (
        <VideoList videos={videos} loading={false} />
      )}
    </div>
  );
};

export default LikedVideos;

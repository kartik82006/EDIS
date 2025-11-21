import { useState, useEffect } from 'react';
import { videoService } from '../services/videoService';
import VideoList from '../components/Video/VideoList';
import UploadVideo from '../components/Video/UploadVideo';
import { useAppSelector } from '../store/hooks';

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async (query = '') => {
    setLoading(true);
    try {
      const params = query ? { query } : {};
      const response = await videoService.getAllVideos(params);
      setVideos(response.data?.docs || []);
    } catch (error) {
      console.error('Failed to fetch videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchVideos(searchQuery);
  };

  return (
    <div className="min-h-screen p-6 animate-fadeIn">
      <div className="max-w-screen-2xl mx-auto">
        {/* Modern Search Bar */}
        <form onSubmit={handleSearch} className="mb-12">
          <div className="max-w-3xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-white/10 rounded-full blur opacity-0 group-hover:opacity-20 transition duration-300" />
              <div className="relative flex gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search videos..."
                  className="flex-1 bg-zinc-950 border border-zinc-900 text-white px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all placeholder:text-zinc-600"
                />
                <button
                  type="submit"
                  className="px-10 py-4 bg-white text-black rounded-full font-semibold hover:bg-zinc-200 transition-all transform hover:scale-105"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </form>

        <VideoList videos={videos} loading={loading} />
      </div>

      {showUploadModal && (
        <UploadVideo
          onClose={() => setShowUploadModal(false)}
          onSuccess={() => {
            setShowUploadModal(false);
            fetchVideos();
          }}
        />
      )}
    </div>
  );
};

export default Home;

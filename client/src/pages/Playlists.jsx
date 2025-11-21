import { useState, useEffect } from 'react';
import { playlistService } from '../services/playlistService';
import { useAppSelector } from '../store/hooks';
import PlaylistCard from '../components/Playlist/PlaylistCard';
import CreatePlaylist from '../components/Playlist/CreatePlaylist';
import { PlaylistListSkeleton } from '../components/Loading/PlaylistCardSkeleton';

const Playlists = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    if (user) {
      fetchPlaylists();
    }
  }, [user]);

  const fetchPlaylists = async () => {
    setLoading(true);
    try {
      const response = await playlistService.getUserPlaylists(user._id);
      const playlistsData = response.data?.data?.playlists || [];
      setPlaylists(Array.isArray(playlistsData) ? playlistsData : []);
    } catch (error) {
      console.error('Failed to fetch playlists:', error);
      setPlaylists([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSuccess = () => {
    fetchPlaylists();
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="h-10 w-48 bg-gray-800 rounded mb-8 animate-pulse" />
        <PlaylistListSkeleton count={6} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-8 flex-col sm:flex-row gap-4">
        <h1 className="text-3xl font-bold text-white">My Playlists</h1>
        <button
          className="px-6 py-2.5 bg-red-600 text-white rounded-3xl text-sm font-semibold hover:bg-red-700 transition-colors"
          onClick={() => setShowCreateModal(true)}
        >
          + Create Playlist
        </button>
      </div>

      {playlists.length === 0 ? (
        <div className="bg-gradient-to-br from-[#1f1f1f] via-[#181818] to-[#1f1f1f] rounded-2xl border-2 border-dashed border-[#3a3a3a] p-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="text-6xl mb-6 animate-pulse">📋</div>
            <h2 className="text-2xl font-bold text-white mb-4">No Playlists Yet</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Create playlists to organize your favorite videos and make them easy to find later.
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-all hover:scale-105 shadow-lg shadow-red-600/30"
            >
              <span>➕</span>
              Create Your First Playlist
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist._id} playlist={playlist} />
          ))}
        </div>
      )}

      {showCreateModal && (
        <CreatePlaylist
          onClose={() => setShowCreateModal(false)}
          onSuccess={handleCreateSuccess}
        />
      )}
    </div>
  );
};

export default Playlists;

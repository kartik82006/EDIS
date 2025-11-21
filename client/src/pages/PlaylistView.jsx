import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { playlistService } from '../services/playlistService';
import VideoList from '../components/Video/VideoList';
import { VideoListSkeleton } from '../components/Loading/VideoCardSkeleton';

const PlaylistView = () => {
  const { playlistId } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlaylist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playlistId]);

  const fetchPlaylist = async () => {
    setLoading(true);
    try {
      const response = await playlistService.getPlaylistById(playlistId);
      setPlaylist(response.data.data);
    } catch (error) {
      console.error('Failed to fetch playlist:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8 pb-6 border-b border-[#3a3a3a]">
          <div className="h-10 w-3/4 bg-gray-800 rounded mb-3 animate-pulse" />
          <div className="h-6 w-1/2 bg-gray-800 rounded mb-3 animate-pulse" />
          <div className="h-4 w-32 bg-gray-800 rounded animate-pulse" />
        </div>
        <VideoListSkeleton count={6} />
      </div>
    );
  }

  if (!playlist) {
    return <div className="text-center py-16 text-gray-400 text-lg">Playlist not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 animate-fadeIn">
      <div className="mb-8 pb-6 border-b border-[#3a3a3a]">
        <h1 className="text-3xl font-bold mb-2 text-white">{playlist.name}</h1>
        {playlist.description && <p className="text-gray-400 mb-3">{playlist.description}</p>}
        <div className="text-sm text-gray-500">
          <span>{playlist.videos?.length || 0} videos</span>
        </div>
      </div>

      <VideoList videos={playlist.videos || []} loading={false} />
    </div>
  );
};

export default PlaylistView;

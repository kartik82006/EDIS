import VideoCard from './VideoCard';
import { VideoListSkeleton } from '../Loading/VideoCardSkeleton';

const VideoList = ({ videos, loading }) => {
  if (loading) {
    return <VideoListSkeleton count={8} />;
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="bg-gradient-to-br from-[#1f1f1f] via-[#181818] to-[#1f1f1f] rounded-2xl border-2 border-dashed border-[#3a3a3a] p-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-6 animate-pulse">🎬</div>
          <h2 className="text-2xl font-bold text-white mb-4">No Videos Found</h2>
          <p className="text-gray-400 mb-6 leading-relaxed">
            No videos match your search. Try different keywords or explore all content.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fadeIn">
      {videos.map((video) => (
        <VideoCard key={video._id} video={video} />
      ))}
    </div>
  );
};

export default VideoList;

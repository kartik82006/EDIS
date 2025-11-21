import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

const VideoCard = ({ video }) => {
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views;
  };

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
    };

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
      }
    }
    return 'Just now';
  };

  return (
    <Link 
      to={`/watch/${video._id}`} 
      className="block group no-underline"
    >
      {/* Modern Card with Hover Effects */}
      <div className="relative">
        {/* Glow Effect on Hover */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-300" />
        
        <div className="relative bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300 group-hover:border-zinc-700 group-hover:shadow-2xl group-hover:shadow-red-600/10">
          {/* Thumbnail */}
          <div className="relative aspect-video bg-zinc-900 overflow-hidden">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {video.duration && (
              <span className="absolute bottom-2 right-2 bg-black/90 backdrop-blur-sm text-white text-xs font-semibold px-2 py-1 rounded-md">
                {formatDuration(video.duration)}
              </span>
            )}
            {/* Gradient Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="flex gap-3">
              <img
                src={video.owner?.avatar}
                alt={video.owner?.username}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0 ring-2 ring-zinc-800 group-hover:ring-red-600/50 transition-all"
              />

              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-sm line-clamp-2 mb-2 group-hover:text-red-400 transition-colors">
                  {video.title}
                </h3>
                <p className="text-zinc-400 text-xs font-medium mb-1 hover:text-zinc-300">
                  {video.owner?.username}
                </p>
                <div className="flex items-center gap-2 text-zinc-500 text-xs">
                  <span className="font-medium">{formatViews(video.views)} views</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-700" />
                  <span>{timeAgo(video.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;

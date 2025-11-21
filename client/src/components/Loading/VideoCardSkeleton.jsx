const VideoCardSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="relative pb-[56.25%] bg-gray-800 rounded-xl mb-3">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%] animate-shimmer rounded-xl" />
      </div>
      <div className="flex gap-3">
        <div className="w-10 h-10 bg-gray-800 rounded-full flex-shrink-0" />
        <div className="flex-1">
          <div className="h-4 bg-gray-800 rounded w-3/4 mb-2" />
          <div className="h-3 bg-gray-800 rounded w-1/2 mb-2" />
          <div className="h-3 bg-gray-800 rounded w-1/3" />
        </div>
      </div>
    </div>
  );
};

const VideoListSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <VideoCardSkeleton key={index} />
      ))}
    </div>
  );
};

export { VideoCardSkeleton, VideoListSkeleton };

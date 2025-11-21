const PlaylistCardSkeleton = () => {
  return (
    <div className="animate-pulse bg-[#1f1f1f] rounded-xl overflow-hidden border border-[#3a3a3a]">
      <div className="relative pb-[56.25%] bg-gray-800">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%] animate-shimmer" />
      </div>
      <div className="p-4">
        <div className="h-5 bg-gray-800 rounded w-3/4 mb-3" />
        <div className="h-4 bg-gray-800 rounded w-1/2 mb-2" />
        <div className="h-4 bg-gray-800 rounded w-2/3" />
      </div>
    </div>
  );
};

const PlaylistListSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <PlaylistCardSkeleton key={index} />
      ))}
    </div>
  );
};

export { PlaylistCardSkeleton, PlaylistListSkeleton };

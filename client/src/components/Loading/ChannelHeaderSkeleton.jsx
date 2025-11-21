const ChannelHeaderSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="relative h-48 bg-gray-800 mb-4">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%] animate-shimmer" />
      </div>
      <div className="flex items-start gap-6 px-6 pb-6">
        <div className="w-32 h-32 bg-gray-800 rounded-full flex-shrink-0 -mt-16 border-4 border-[#0f0f0f]" />
        <div className="flex-1 mt-2">
          <div className="h-8 bg-gray-800 rounded w-1/3 mb-3" />
          <div className="h-4 bg-gray-800 rounded w-1/4 mb-3" />
          <div className="h-4 bg-gray-800 rounded w-1/5" />
        </div>
      </div>
    </div>
  );
};

export default ChannelHeaderSkeleton;

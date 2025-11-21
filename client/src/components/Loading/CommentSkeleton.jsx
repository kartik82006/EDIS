const CommentSkeleton = () => {
  return (
    <div className="flex gap-3 animate-pulse">
      <div className="w-10 h-10 bg-gray-800 rounded-full flex-shrink-0" />
      <div className="flex-1">
        <div className="h-4 bg-gray-800 rounded w-1/4 mb-2" />
        <div className="h-3 bg-gray-800 rounded w-full mb-2" />
        <div className="h-3 bg-gray-800 rounded w-5/6" />
      </div>
    </div>
  );
};

const CommentListSkeleton = ({ count = 5 }) => {
  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, index) => (
        <CommentSkeleton key={index} />
      ))}
    </div>
  );
};

export { CommentSkeleton, CommentListSkeleton };

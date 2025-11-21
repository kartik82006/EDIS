import { useState } from 'react';
import { likeService } from '../../services/likeService';

const LikeButton = ({ videoId, initialLikes = 0, initialLiked = false }) => {
  const [isLiked, setIsLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialLikes);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    setLoading(true);
    try {
      await likeService.toggleVideoLike(videoId);
      setIsLiked(!isLiked);
      setCount(isLiked ? count - 1 : count + 1);
    } catch (error) {
      console.error('Failed to toggle like:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className={`flex items-center gap-2 px-4 py-2.5 rounded-3xl text-white text-sm font-semibold transition-all ${
        isLiked ? 'bg-red-600/20' : 'bg-[#272727]'
      } hover:bg-[#3a3a3a] disabled:opacity-60 disabled:cursor-not-allowed`}
      onClick={handleLike}
      disabled={loading}
    >
      <span className="text-lg">{isLiked ? '❤️' : '🤍'}</span>
      <span className="text-sm">{count}</span>
    </button>
  );
};

export default LikeButton;

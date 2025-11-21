import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { videoService } from '../services/videoService';
import CommentSection from '../components/Interaction/CommentSection';
import LikeButton from '../components/Interaction/LikeButton';
import SubscribeButton from '../components/Channel/SubscribeButton';
import { useAppSelector } from '../store/hooks';
import Spinner from '../components/Loading/Spinner';

const Watch = () => {
  const { videoId } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    fetchVideo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId]);

  const fetchVideo = async () => {
    setLoading(true);
    try {
      const response = await videoService.getVideoById(videoId);
      setVideo(response.data.data);
    } catch (error) {
      console.error('Failed to fetch video:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <Spinner size="xl" className="mx-auto mb-4" />
          <p className="text-gray-400 text-lg">Loading video...</p>
        </div>
      </div>
    );
  }

  if (!video) {
    return <div className="text-center py-16 px-5 text-gray-400 text-lg">Video not found</div>;
  }

  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views;
  };

  return (
    <div className="max-w-[1400px] mx-auto p-6 animate-fadeIn">
      <div className="aspect-video bg-black rounded-xl overflow-hidden mb-4">
        <video src={video.videoFile} controls className="w-full h-full" />
      </div>

      <h1 className="text-2xl font-bold text-white mb-3">{video.title}</h1>

      <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#3a3a3a] flex-col gap-4 md:flex-row">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <img
            src={video.owner?.avatar}
            alt={video.owner?.username}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-white font-semibold">{video.owner?.username}</p>
            <p className="text-gray-400 text-sm">{video.owner?.subscribersCount || 0} subscribers</p>
          </div>
          {user && user._id !== video.owner?._id && (
            <SubscribeButton channelId={video.owner?._id} initialSubscribed={video.owner?.isSubscribed} />
          )}
        </div>

        <div className="flex gap-3 w-full md:w-auto justify-center">
          <LikeButton videoId={video._id} initialLikes={video.likesCount} initialLiked={video.isLiked} />
        </div>
      </div>

      <div className="bg-[#1f1f1f] rounded-xl p-4 mb-6">
        <div className="flex gap-3 text-sm text-gray-400 mb-3">
          <span>{formatViews(video.views)} views</span>
          <span>•</span>
          <span>{new Date(video.createdAt).toLocaleDateString()}</span>
        </div>
        <p className="text-white text-sm whitespace-pre-wrap">{video.description}</p>
      </div>

      <CommentSection videoId={video._id} />
    </div>
  );
};

export default Watch;

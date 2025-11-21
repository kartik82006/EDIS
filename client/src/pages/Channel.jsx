import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { userService } from '../services/userService';
import { videoService } from '../services/videoService';
import ChannelHeader from '../components/Channel/ChannelHeader';
import VideoList from '../components/Video/VideoList';
import { useAppSelector } from '../store/hooks';
import ChannelHeaderSkeleton from '../components/Loading/ChannelHeaderSkeleton';
import { VideoListSkeleton } from '../components/Loading/VideoCardSkeleton';

const Channel = () => {
  const { username } = useParams();
  const { user } = useAppSelector((state) => state.auth);
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChannel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  const fetchChannel = async () => {
    setLoading(true);
    try {
      const response = await userService.getUserChannelProfile(username);
      setChannel(response.data.data);
      
      // Fetch channel videos
      const videosResponse = await videoService.getAllVideos({ userId: response.data.data._id });
      setVideos(videosResponse.data?.docs || []);
    } catch (error) {
      console.error('Failed to fetch channel:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1800px] mx-auto">
        <ChannelHeaderSkeleton />
        <div className="p-5">
          <div className="h-8 w-32 bg-gray-800 rounded mb-6 animate-pulse" />
          <VideoListSkeleton count={8} />
        </div>
      </div>
    );
  }

  if (!channel) {
    return <div className="text-center py-16 px-5 text-gray-400 text-lg">Channel not found</div>;
  }

  return (
    <div className="max-w-[1800px] mx-auto animate-fadeIn">
      <ChannelHeader channel={channel} />
      
      <div className="p-5">
        <h2 className="text-2xl mb-6 text-white">Videos</h2>
        <VideoList videos={videos} loading={false} />
      </div>
    </div>
  );
};

export default Channel;

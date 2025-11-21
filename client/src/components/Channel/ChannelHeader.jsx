import { Link } from 'react-router-dom';
import SubscribeButton from './SubscribeButton';
import { useAppSelector } from '../../store/hooks';

const ChannelHeader = ({ channel }) => {
  const { user } = useAppSelector((state) => state.auth);
  const isOwnChannel = user?._id === channel._id;

  const formatSubscribers = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count;
  };

  return (
    <div className="w-full mb-6">
      {channel.coverImage && (
        <div className="w-full h-52 bg-[#202020] rounded-xl overflow-hidden mb-6">
          <img src={channel.coverImage} alt={channel.fullName} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex items-start gap-6 px-5 flex-col md:flex-row md:items-center">
        <div className="flex-shrink-0">
          <img
            src={channel.avatar}
            alt={channel.username}
            className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-[#0f0f0f]"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">{channel.fullName}</h1>
          <div className="flex gap-2 items-center text-gray-400 text-sm flex-wrap">
            <span className="text-gray-400">@{channel.username}</span>
            <span>•</span>
            <span>{formatSubscribers(channel.subscribersCount || 0)} subscribers</span>
          </div>
        </div>

        <div className="flex gap-3 items-center w-full md:w-auto">
          {!isOwnChannel && user && (
            <SubscribeButton channelId={channel._id} initialSubscribed={channel.isSubscribed} />
          )}
          {isOwnChannel && (
            <Link
              to="/dashboard"
              className="px-6 py-2.5 bg-[#272727] text-white rounded-3xl text-sm font-semibold no-underline hover:bg-[#3a3a3a] transition-colors"
            >
              Manage Channel
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChannelHeader;

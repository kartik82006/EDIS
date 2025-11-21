import { Link } from 'react-router-dom';

const PlaylistCard = ({ playlist }) => {
  const videoCount = playlist.videos?.length || 0;

  return (
    <Link to={`/playlist/${playlist._id}`} className="block rounded-xl overflow-hidden bg-[#1f1f1f] hover:bg-[#272727] border border-[#3a3a3a] hover:border-red-600/50 transition-all duration-200 no-underline group hover:scale-[1.02] hover:shadow-lg hover:shadow-red-600/10">
      <div className="relative aspect-video bg-[#0f0f0f] overflow-hidden">
        {playlist.videos && playlist.videos[0] ? (
          <img src={playlist.videos[0].thumbnail} alt={playlist.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">No videos</div>
        )}
        <div className="absolute bottom-0 right-0 bg-black/80 px-3 py-1.5 m-2 rounded text-xs text-white font-semibold">
          <span>{videoCount} videos</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold mb-1 line-clamp-2">{playlist.name}</h3>
        {playlist.description && <p className="text-gray-400 text-sm line-clamp-2">{playlist.description}</p>}
      </div>
    </Link>
  );
};

export default PlaylistCard;

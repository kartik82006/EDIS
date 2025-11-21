import { Link } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

const Sidebar = () => {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <aside className="w-64 bg-zinc-950/50 backdrop-blur-xl border-r border-zinc-800/50 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto hidden md:block">
      <nav className="py-6 px-3">
        <Link
          to="/"
          className="group flex items-center gap-4 px-4 py-3 text-zinc-300 hover:bg-zinc-800/50 hover:text-white transition-all rounded-xl no-underline mb-1"
        >
          <span className="text-2xl group-hover:scale-110 transition-transform">🏠</span>
          <span className="font-semibold">Home</span>
        </Link>

        {user && (
          <>
            <div className="h-px bg-zinc-800 my-4 mx-4" />
            
            <Link
              to={`/channel/${user.username}`}
              className="group flex items-center gap-4 px-4 py-3 text-zinc-300 hover:bg-zinc-800/50 hover:text-white transition-all rounded-xl no-underline mb-1"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">📺</span>
              <span className="font-semibold">Your Channel</span>
            </Link>

            <Link
              to="/playlists"
              className="group flex items-center gap-4 px-4 py-3 text-zinc-300 hover:bg-zinc-800/50 hover:text-white transition-all rounded-xl no-underline mb-1"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">📋</span>
              <span className="font-semibold">Playlists</span>
            </Link>

            <Link
              to="/history"
              className="group flex items-center gap-4 px-4 py-3 text-zinc-300 hover:bg-zinc-800/50 hover:text-white transition-all rounded-xl no-underline mb-1"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">🕒</span>
              <span className="font-semibold">History</span>
            </Link>

            <Link
              to="/liked-videos"
              className="group flex items-center gap-4 px-4 py-3 text-zinc-300 hover:bg-zinc-800/50 hover:text-white transition-all rounded-xl no-underline mb-1"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">👍</span>
              <span className="font-semibold">Liked Videos</span>
            </Link>

            <div className="h-px bg-zinc-800 my-4 mx-4" />

            <Link
              to="/dashboard"
              className="group flex items-center gap-4 px-4 py-3 text-zinc-300 hover:bg-gradient-to-r hover:from-red-600/20 hover:to-pink-600/20 hover:text-white transition-all rounded-xl no-underline border border-transparent hover:border-red-600/30"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">📊</span>
              <span className="font-semibold">Dashboard</span>
            </Link>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;

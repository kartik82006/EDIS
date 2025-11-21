import { Link } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

const Sidebar = () => {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <aside className="w-64 bg-[#010101]/50 backdrop-blur-xl border-r border-[#C5B3ED]/20 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto hidden md:block">
      <nav className="py-6 px-3">
        <Link
          to="/"
          className="group flex items-center gap-4 px-4 py-3 text-zinc-400 hover:bg-[#C5B3ED]/10 hover:text-[#C5B3ED] transition-all rounded-xl no-underline mb-1"
        >
          <span className="text-2xl group-hover:scale-110 transition-transform">🏠</span>
          <span className="font-semibold">Home</span>
        </Link>

        {user && (
          <>
            <div className="h-px bg-[#C5B3ED]/20 my-4 mx-4" />
            
            <Link
              to={`/channel/${user.username}`}
              className="group flex items-center gap-4 px-4 py-3 text-zinc-400 hover:bg-[#C5B3ED]/10 hover:text-[#C5B3ED] transition-all rounded-xl no-underline mb-1"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">📺</span>
              <span className="font-semibold">Your Channel</span>
            </Link>

            <Link
              to="/playlists"
              className="group flex items-center gap-4 px-4 py-3 text-zinc-400 hover:bg-[#C5B3ED]/10 hover:text-[#C5B3ED] transition-all rounded-xl no-underline mb-1"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">📋</span>
              <span className="font-semibold">Playlists</span>
            </Link>

            <Link
              to="/history"
              className="group flex items-center gap-4 px-4 py-3 text-zinc-400 hover:bg-[#C5B3ED]/10 hover:text-[#C5B3ED] transition-all rounded-xl no-underline mb-1"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">🕒</span>
              <span className="font-semibold">History</span>
            </Link>

            <Link
              to="/liked-videos"
              className="group flex items-center gap-4 px-4 py-3 text-zinc-400 hover:bg-[#C5B3ED]/10 hover:text-[#C5B3ED] transition-all rounded-xl no-underline mb-1"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">👍</span>
              <span className="font-semibold">Liked Videos</span>
            </Link>

            <div className="h-px bg-[#C5B3ED]/20 my-4 mx-4" />

            <Link
              to="/dashboard"
              className="group flex items-center gap-4 px-4 py-3 text-zinc-400 hover:bg-[#F3B208]/10 hover:text-[#F3B208] transition-all rounded-xl no-underline border border-transparent hover:border-[#F3B208]/30"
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

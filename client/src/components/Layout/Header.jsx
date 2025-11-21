import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import { useState } from 'react';
import UploadVideo from '../Video/UploadVideo';

const Header = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      <header className="sticky top-0 z-[100] bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo with Gradient */}
          <Link 
            to="/" 
            className="text-2xl font-bold bg-gradient-to-r from-red-600 via-red-500 to-pink-600 bg-clip-text text-transparent no-underline hover:from-red-500 hover:via-red-400 hover:to-pink-500 transition-all"
          >
            VideoTube
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                {/* Upload Button with Modern Styling */}
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="group relative px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full text-sm font-semibold overflow-hidden transition-all hover:shadow-lg hover:shadow-red-600/50 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="text-lg">+</span>
                    Upload Video
                  </span>
                </button>

                {/* User Avatar Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-zinc-800 hover:ring-red-600 transition-all hover:scale-105"
                  >
                    <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                  </button>

                  {showDropdown && (
                    <div className="absolute right-0 mt-3 w-60 bg-zinc-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-zinc-800 py-2 animate-fadeIn">
                      <div className="px-4 py-3 border-b border-zinc-800">
                        <p className="text-white font-semibold text-sm">{user.fullName}</p>
                        <p className="text-zinc-400 text-xs">@{user.username}</p>
                      </div>
                      
                      <Link
                        to={`/channel/${user.username}`}
                        className="flex items-center gap-3 px-4 py-2.5 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors no-underline"
                        onClick={() => setShowDropdown(false)}
                      >
                        <span className="text-lg">👤</span>
                        Your Channel
                      </Link>
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-3 px-4 py-2.5 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors no-underline"
                        onClick={() => setShowDropdown(false)}
                      >
                        <span className="text-lg">📊</span>
                        Dashboard
                      </Link>
                      <Link
                        to="/playlists"
                        className="flex items-center gap-3 px-4 py-2.5 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors no-underline"
                        onClick={() => setShowDropdown(false)}
                      >
                        <span className="text-lg">📋</span>
                        Playlists
                      </Link>
                      
                      <div className="h-px bg-zinc-800 my-2" />
                      
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-red-400 hover:bg-zinc-800 transition-colors text-left"
                      >
                        <span className="text-lg">🚪</span>
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  className="px-6 py-2.5 text-zinc-300 border border-zinc-800 rounded-full text-sm font-semibold hover:bg-zinc-800 hover:text-white hover:border-zinc-700 transition-all no-underline"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full text-sm font-semibold hover:from-red-700 hover:to-red-800 transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 no-underline"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {showUploadModal && (
        <UploadVideo
          onClose={() => setShowUploadModal(false)}
          onSuccess={() => setShowUploadModal(false)}
        />
      )}
    </>
  );
};

export default Header;

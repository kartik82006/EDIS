import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import { useState } from 'react';
import UploadVideo from '../Video/UploadVideo';
import { useToast } from '../../contexts/ToastContext';

const Header = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const { showToast } = useToast();

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      showToast('Logged out successfully. See you soon! 👋', 'success');
      navigate('/login');
    } catch (error) {
      showToast('Failed to logout. Please try again.');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[100] bg-black/90 backdrop-blur-xl border-b border-zinc-900 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo with Gradient */}
          <Link 
            to="/" 
            className="text-2xl font-bold text-white no-underline hover:text-zinc-300 transition-all"
          >
            VideoTube
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                {/* Upload Button with Modern Styling */}
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="group relative px-6 py-2.5 bg-white text-black rounded-full text-sm font-semibold transition-all hover:bg-zinc-200 hover:scale-105"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">+</span>
                    Upload Video
                  </span>
                </button>

                {/* User Avatar Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-zinc-800 hover:ring-white transition-all hover:scale-105"
                  >
                    <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                  </button>

                  {showDropdown && (
                    <div className="absolute right-0 mt-3 w-60 bg-zinc-950/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-zinc-900 py-2 animate-fadeIn">
                      <div className="px-4 py-3 border-b border-zinc-900">
                        <p className="text-white font-semibold text-sm">{user.fullName}</p>
                        <p className="text-zinc-500 text-xs">@{user.username}</p>
                      </div>
                      
                      <Link
                        to={`/channel/${user.username}`}
                        className="flex items-center gap-3 px-4 py-2.5 text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors no-underline"
                        onClick={() => setShowDropdown(false)}
                      >
                        <span className="text-lg">👤</span>
                        Your Channel
                      </Link>
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-3 px-4 py-2.5 text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors no-underline"
                        onClick={() => setShowDropdown(false)}
                      >
                        <span className="text-lg">📊</span>
                        Dashboard
                      </Link>
                      <Link
                        to="/playlists"
                        className="flex items-center gap-3 px-4 py-2.5 text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors no-underline"
                        onClick={() => setShowDropdown(false)}
                      >
                        <span className="text-lg">📋</span>
                        Playlists
                      </Link>
                      
                      <div className="h-px bg-zinc-900 my-2" />
                      
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-white hover:bg-zinc-900 transition-colors text-left"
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
                  className="px-6 py-2.5 text-zinc-400 border border-zinc-800 rounded-full text-sm font-semibold hover:bg-zinc-900 hover:text-white hover:border-zinc-700 transition-all no-underline"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-semibold hover:bg-zinc-200 transition-all no-underline"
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

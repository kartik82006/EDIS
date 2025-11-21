import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../store/hooks';
import { login } from '../store/slices/authSlice';
import { useToast } from '../contexts/ToastContext';
import Spinner from '../components/Loading/Spinner';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await dispatch(login(formData)).unwrap();
      showToast('Welcome back! Login successful', 'success');
      navigate('/');
    } catch (err) {
      showToast(err || 'Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#010101] p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold text-[#C5B3ED] mb-3">EDIS</h1>
          <p className="text-zinc-500 font-medium">Welcome back! Please login to your account.</p>
        </div>

        <div className="bg-[#010101] border border-[#C5B3ED]/30 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Login</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-zinc-400 mb-2 text-sm font-semibold">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="Enter your username"
                className="w-full bg-[#010101] border border-[#C5B3ED]/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C5B3ED] focus:border-transparent transition-all font-medium placeholder:text-zinc-700 hover:border-[#C5B3ED]/50"
              />
            </div>

            <div className="mb-6">
              <label className="block text-zinc-400 mb-2 text-sm font-semibold">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                className="w-full bg-[#010101] border border-[#C5B3ED]/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C5B3ED] focus:border-transparent transition-all font-medium placeholder:text-zinc-700 hover:border-[#C5B3ED]/50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C5B3ED] text-[#010101] py-3.5 rounded-xl font-bold hover:bg-[#F3B208] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <Spinner size="sm" />}
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-center text-zinc-500 mt-6 text-sm font-medium">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#C5B3ED] hover:text-[#F3B208] font-bold transition-colors underline underline-offset-4">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../store/hooks';
import { register as registerUser } from '../store/slices/authSlice';
import Spinner from '../components/Loading/Spinner';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    avatar: null,
    coverImage: null,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const data = new FormData();
    data.append('fullName', formData.fullName);
    data.append('email', formData.email);
    data.append('username', formData.username);
    data.append('password', formData.password);
    if (formData.avatar) data.append('avatar', formData.avatar);
    if (formData.coverImage) data.append('coverImage', formData.coverImage);

    try {
      await dispatch(registerUser(data)).unwrap();
      navigate('/');
    } catch (err) {
      setError(err || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-red-600 mb-2">VideoTube</h1>
          <p className="text-gray-400">Create your account and start sharing videos!</p>
        </div>

        <div className="bg-[#1f1f1f] rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Sign Up</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-300 mb-2 text-sm">Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-2 text-sm">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-2 text-sm">Username *</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-2 text-sm">Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-300 mb-2 text-sm">Avatar *</label>
              <input
                type="file"
                name="avatar"
                onChange={handleChange}
                accept="image/*"
                required
                className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-gray-400 px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-red-600 file:text-white hover:file:bg-red-700 file:cursor-pointer"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-300 mb-2 text-sm">Cover Image (Optional)</label>
              <input
                type="file"
                name="coverImage"
                onChange={handleChange}
                accept="image/*"
                className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-gray-400 px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-red-600 file:text-white hover:file:bg-red-700 file:cursor-pointer"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <Spinner size="sm" />}
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center text-gray-400 mt-6 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-red-600 hover:text-red-500 font-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

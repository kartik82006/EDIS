import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../store/hooks';
import { register as registerUser } from '../store/slices/authSlice';
import { useToast } from '../contexts/ToastContext';
import { userService } from '../services/userService';
import Spinner from '../components/Loading/Spinner';

const Register = () => {
  const [step, setStep] = useState(1); // 1: Basic info, 2: Images
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    avatar: null,
    coverImage: null,
  });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [avatarDragActive, setAvatarDragActive] = useState(false);
  const [coverDragActive, setCoverDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Validation states
  const [usernameStatus, setUsernameStatus] = useState({ checking: false, available: null, message: '' });
  const [emailStatus, setEmailStatus] = useState({ checking: false, available: null, message: '' });
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const usernameTimeoutRef = useRef(null);
  const emailTimeoutRef = useRef(null);

  // Debounced username check
  const checkUsername = useCallback(async (username) => {
    if (!username || username.length < 3) {
      setUsernameStatus({ checking: false, available: null, message: '' });
      return;
    }

    setUsernameStatus({ checking: true, available: null, message: 'Checking availability...' });

    try {
      const response = await userService.checkUsername(username);
      const isTaken = response.data?.data?.isTaken;
      
      setUsernameStatus({
        checking: false,
        available: !isTaken,
        message: isTaken ? 'Username is already taken' : 'Username is available'
      });
    } catch (error) {
      setUsernameStatus({ checking: false, available: null, message: '' });
    }
  }, []);

  // Debounced email check
  const checkEmail = useCallback(async (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setEmailStatus({ checking: false, available: null, message: '' });
      return;
    }

    setEmailStatus({ checking: true, available: null, message: 'Checking availability...' });

    try {
      const response = await userService.checkEmail(email);
      const isTaken = response.data?.data?.isTaken;
      
      setEmailStatus({
        checking: false,
        available: !isTaken,
        message: isTaken ? 'Email is already registered' : 'Email is available'
      });
    } catch (error) {
      setEmailStatus({ checking: false, available: null, message: '' });
    }
  }, []);

  // Handle username change with debounce
  useEffect(() => {
    if (formData.username) {
      if (usernameTimeoutRef.current) {
        clearTimeout(usernameTimeoutRef.current);
      }
      usernameTimeoutRef.current = setTimeout(() => {
        checkUsername(formData.username);
      }, 500);
    }
    return () => {
      if (usernameTimeoutRef.current) {
        clearTimeout(usernameTimeoutRef.current);
      }
    };
  }, [formData.username, checkUsername]);

  // Handle email change with debounce
  useEffect(() => {
    if (formData.email) {
      if (emailTimeoutRef.current) {
        clearTimeout(emailTimeoutRef.current);
      }
      emailTimeoutRef.current = setTimeout(() => {
        checkEmail(formData.email);
      }, 500);
    }
    return () => {
      if (emailTimeoutRef.current) {
        clearTimeout(emailTimeoutRef.current);
      }
    };
  }, [formData.email, checkEmail]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      const file = files[0];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        showToast('Please upload a valid image file (PNG, JPG, or WebP)');
        e.target.value = '';
        return;
      }
      
      setFormData({ ...formData, [name]: file });
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        if (name === 'avatar') {
          setAvatarPreview(reader.result);
        } else if (name === 'coverImage') {
          setCoverPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleDrag = (e, type) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      if (type === 'avatar') {
        setAvatarDragActive(true);
      } else if (type === 'cover') {
        setCoverDragActive(true);
      }
    } else if (e.type === "dragleave") {
      if (type === 'avatar') {
        setAvatarDragActive(false);
      } else if (type === 'cover') {
        setCoverDragActive(false);
      }
    }
  };

  const handleDrop = (e, type) => {
    e.preventDefault();
    e.stopPropagation();
    setAvatarDragActive(false);
    setCoverDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      
      if (file.type.startsWith('image/')) {
        if (type === 'avatar') {
          setFormData({ ...formData, avatar: file });
          const reader = new FileReader();
          reader.onloadend = () => setAvatarPreview(reader.result);
          reader.readAsDataURL(file);
        } else if (type === 'cover') {
          setFormData({ ...formData, coverImage: file });
          const reader = new FileReader();
          reader.onloadend = () => setCoverPreview(reader.result);
          reader.readAsDataURL(file);
        }
      } else {
        showToast('Please upload a valid image file (PNG, JPG, or WebP)');
      }
    }
  };

  const handleNext = () => {
    if (!formData.fullName || !formData.email || !formData.username || !formData.password) {
      showToast('Please fill in all required fields');
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.avatar) {
      showToast('Please upload your avatar image');
      return;
    }
    
    setLoading(true);

    const data = new FormData();
    data.append('fullName', formData.fullName);
    data.append('email', formData.email);
    data.append('username', formData.username);
    data.append('password', formData.password);
    data.append('avatar', formData.avatar);
    if (formData.coverImage) data.append('coverImage', formData.coverImage);

    try {
      await dispatch(registerUser(data)).unwrap();
      showToast('Account created successfully! Welcome to EDIS', 'success');
      navigate('/');
    } catch (err) {
      showToast(err || 'Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#010101] p-4 py-12">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold text-[#C5B3ED] mb-3">EDIS</h1>
          <p className="text-zinc-500 font-medium">Create your account and start sharing videos!</p>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className={`flex items-center gap-2 transition-all ${step === 1 ? 'text-[#C5B3ED]' : 'text-zinc-600'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all ${step === 1 ? 'bg-[#C5B3ED] text-[#010101]' : 'bg-zinc-900 border border-[#C5B3ED]/30 text-zinc-600'}`}>
                1
              </div>
              <span className="font-semibold text-sm">Account Info</span>
            </div>
            <div className={`w-12 h-0.5 transition-all ${step === 2 ? 'bg-[#C5B3ED]' : 'bg-zinc-900'}`} />
            <div className={`flex items-center gap-2 transition-all ${step === 2 ? 'text-[#C5B3ED]' : 'text-zinc-600'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all ${step === 2 ? 'bg-[#C5B3ED] text-[#010101]' : 'bg-zinc-900 border border-[#C5B3ED]/30 text-zinc-600'}`}>
                2
              </div>
              <span className="font-semibold text-sm">Profile Images</span>
            </div>
          </div>
        </div>

        <div className="bg-[#010101] border border-[#C5B3ED]/30 rounded-2xl p-8 shadow-2xl">
          {step === 1 ? (
            <>
              <h2 className="text-2xl font-bold text-white mb-6">Account Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-zinc-400 mb-2 text-sm font-semibold">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full bg-[#010101] border border-[#C5B3ED]/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C5B3ED] focus:border-transparent transition-all font-medium placeholder:text-zinc-700 hover:border-[#C5B3ED]/50"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-2 text-sm font-semibold">Email *</label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      className={`w-full bg-[#010101] text-white px-4 py-3 pr-12 rounded-xl focus:outline-none transition-all font-medium placeholder:text-zinc-700 ${
                        emailStatus.checking
                          ? 'border-2 border-zinc-600'
                          : emailStatus.available === true
                          ? 'border-2 border-[#F3B208] focus:ring-2 focus:ring-[#F3B208]'
                          : emailStatus.available === false
                          ? 'border-2 border-red-500 focus:ring-2 focus:ring-red-500'
                          : 'border border-[#C5B3ED]/30 hover:border-[#C5B3ED]/50 focus:ring-2 focus:ring-[#C5B3ED]'
                      }`}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      {emailStatus.checking && (
                        <div className="w-5 h-5 border-2 border-zinc-600 border-t-[#C5B3ED] rounded-full animate-spin" />
                      )}
                      {!emailStatus.checking && emailStatus.available === true && (
                        <span className="text-[#F3B208] text-xl">✓</span>
                      )}
                      {!emailStatus.checking && emailStatus.available === false && (
                        <span className="text-red-500 text-xl">×</span>
                      )}
                    </div>
                  </div>
                  {emailStatus.message && (
                    <p className={`text-xs mt-1.5 font-medium ${
                      emailStatus.available === true ? 'text-[#F3B208]' : 
                      emailStatus.available === false ? 'text-red-500' : 'text-zinc-500'
                    }`}>
                      {emailStatus.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-zinc-400 mb-2 text-sm font-semibold">Username *</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      placeholder="Choose a unique username"
                      className={`w-full bg-[#010101] text-white px-4 py-3 pr-12 rounded-xl focus:outline-none transition-all font-medium placeholder:text-zinc-700 ${
                        usernameStatus.checking
                          ? 'border-2 border-zinc-600'
                          : usernameStatus.available === true
                          ? 'border-2 border-[#F3B208] focus:ring-2 focus:ring-[#F3B208]'
                          : usernameStatus.available === false
                          ? 'border-2 border-red-500 focus:ring-2 focus:ring-red-500'
                          : 'border border-[#C5B3ED]/30 hover:border-[#C5B3ED]/50 focus:ring-2 focus:ring-[#C5B3ED]'
                      }`}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      {usernameStatus.checking && (
                        <div className="w-5 h-5 border-2 border-zinc-600 border-t-[#C5B3ED] rounded-full animate-spin" />
                      )}
                      {!usernameStatus.checking && usernameStatus.available === true && (
                        <span className="text-[#F3B208] text-xl">✓</span>
                      )}
                      {!usernameStatus.checking && usernameStatus.available === false && (
                        <span className="text-red-500 text-xl">×</span>
                      )}
                    </div>
                  </div>
                  {usernameStatus.message && (
                    <p className={`text-xs mt-1.5 font-medium ${
                      usernameStatus.available === true ? 'text-[#F3B208]' : 
                      usernameStatus.available === false ? 'text-red-500' : 'text-zinc-500'
                    }`}>
                      {usernameStatus.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-zinc-400 mb-2 text-sm font-semibold">Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Create a strong password"
                    className="w-full bg-[#010101] border border-[#C5B3ED]/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C5B3ED] focus:border-transparent transition-all font-medium placeholder:text-zinc-700 hover:border-[#C5B3ED]/50"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full bg-[#C5B3ED] text-[#010101] py-3.5 rounded-xl font-bold hover:bg-[#F3B208] transition-all mt-6"
                >
                  Next: Upload Images →
                </button>
              </div>

              <p className="text-center text-zinc-500 mt-6 text-sm font-medium">
                Already have an account?{' '}
                <Link to="/login" className="text-[#C5B3ED] hover:text-[#F3B208] font-bold transition-colors underline underline-offset-4">
                  Login
                </Link>
              </p>
            </>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Profile Images</h2>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-zinc-500 hover:text-[#C5B3ED] text-sm font-semibold transition-colors"
                >
                  ← Back
                </button>
              </div>

              <div className="space-y-6">
                {/* Avatar Upload */}
                <div>
                  <label className="block text-zinc-400 mb-3 text-sm font-semibold">Profile Picture (Avatar) *</label>
                  {!avatarPreview ? (
                    <div
                      className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer overflow-hidden ${
                        avatarDragActive
                          ? 'border-[#C5B3ED] bg-[#C5B3ED]/5 shadow-lg shadow-[#C5B3ED]/10' 
                          : 'border-[#C5B3ED]/30 hover:border-[#C5B3ED]/50 bg-[#010101] hover:bg-[#C5B3ED]/5'
                      }`}
                      onDragEnter={(e) => handleDrag(e, 'avatar')}
                      onDragLeave={(e) => handleDrag(e, 'avatar')}
                      onDragOver={(e) => handleDrag(e, 'avatar')}
                      onDrop={(e) => handleDrop(e, 'avatar')}
                      onClick={() => avatarInputRef.current?.click()}
                    >
                      <div className="flex flex-col items-center gap-3">
                        <div className="text-6xl hover:scale-110 transition-transform">
                          👤
                        </div>
                        <div>
                          <p className="text-white font-semibold mb-1">Click to upload or drag and drop</p>
                          <p className="text-zinc-500 text-sm">PNG, JPG or WebP (Square recommended)</p>
                        </div>
                      </div>
                      <input
                        ref={avatarInputRef}
                        type="file"
                        name="avatar"
                        onChange={handleChange}
                        accept="image/*"
                        required
                        className="hidden"
                      />
                    </div>
                  ) : (
                    <div className="relative border border-[#C5B3ED]/30 rounded-2xl p-4 bg-[#010101]">
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-24 bg-[#010101] rounded-full overflow-hidden shrink-0 border-2 border-[#C5B3ED]">
                          <img src={avatarPreview} alt="Avatar preview" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-semibold mb-1">Avatar uploaded</p>
                          <p className="text-zinc-500 text-sm">Looking great! 👍</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setAvatarPreview(null);
                            setFormData({ ...formData, avatar: null });
                          }}
                          className="text-zinc-500 hover:text-white transition-colors"
                        >
                          <span className="text-2xl">×</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Cover Image Upload */}
                <div>
                  <label className="block text-zinc-400 mb-3 text-sm font-semibold">
                    Cover Image <span className="text-zinc-600 font-normal italic">(Optional)</span>
                  </label>
                  {!coverPreview ? (
                    <div
                      className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer overflow-hidden ${
                        coverDragActive
                          ? 'border-[#C5B3ED] bg-[#C5B3ED]/5 shadow-lg shadow-[#C5B3ED]/10' 
                          : 'border-[#C5B3ED]/30 hover:border-[#C5B3ED]/50 bg-[#010101] hover:bg-[#C5B3ED]/5'
                      }`}
                      onDragEnter={(e) => handleDrag(e, 'cover')}
                      onDragLeave={(e) => handleDrag(e, 'cover')}
                      onDragOver={(e) => handleDrag(e, 'cover')}
                      onDrop={(e) => handleDrop(e, 'cover')}
                      onClick={() => coverInputRef.current?.click()}
                    >
                      <div className="flex flex-col items-center gap-3">
                        <div className="text-6xl hover:scale-110 transition-transform">
                          🖼️
                        </div>
                        <div>
                          <p className="text-white font-semibold mb-1">Upload Channel Banner</p>
                          <p className="text-zinc-500 text-sm">PNG, JPG or WebP (Recommended: 1920x1080)</p>
                        </div>
                      </div>
                      <input
                        ref={coverInputRef}
                        type="file"
                        name="coverImage"
                        onChange={handleChange}
                        accept="image/*"
                        className="hidden"
                      />
                    </div>
                  ) : (
                    <div className="relative border border-[#C5B3ED]/30 rounded-2xl p-4 bg-[#010101]">
                      <div className="flex items-center gap-4">
                        <div className="w-48 h-28 bg-[#010101] rounded-xl overflow-hidden shrink-0 border border-[#C5B3ED]/30">
                          <img src={coverPreview} alt="Cover preview" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-semibold mb-1">Cover image uploaded</p>
                          <p className="text-zinc-500 text-sm">Perfect for your channel! 🎨</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setCoverPreview(null);
                            setFormData({ ...formData, coverImage: null });
                          }}
                          className="text-zinc-500 hover:text-[#C5B3ED] transition-colors"
                        >
                          <span className="text-2xl">×</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading || !formData.avatar}
                  className="w-full bg-[#C5B3ED] text-[#010101] py-3.5 rounded-xl font-bold hover:bg-[#F3B208] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6"
                >
                  {loading && <Spinner size="sm" />}
                  {loading ? 'Creating Account...' : 'Complete Sign Up'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;

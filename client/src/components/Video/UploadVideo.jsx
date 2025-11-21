import { useState, useRef } from 'react';
import { videoService } from '../../services/videoService';
import { useToast } from '../../contexts/ToastContext';
import Spinner from '../Loading/Spinner';

const UploadVideo = ({ onClose, onSuccess }) => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoFile: null,
    thumbnail: null,
  });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [videoPreview, setVideoPreview] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [videoDragActive, setVideoDragActive] = useState(false);
  const [thumbnailDragActive, setThumbnailDragActive] = useState(false);
  const videoInputRef = useRef(null);
  const thumbnailInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      const file = files[0];
      
      // Validate file type
      if (name === 'videoFile' && !file.type.startsWith('video/')) {
        showToast('Please upload a valid video file (MP4, WebM, or OGG)');
        e.target.value = '';
        return;
      }
      
      if (name === 'thumbnail' && !file.type.startsWith('image/')) {
        showToast('Please upload a valid image file (PNG, JPG, or WebP)');
        e.target.value = '';
        return;
      }
      
      setFormData({ ...formData, [name]: file });
      
      // Create preview and show success
      if (name === 'thumbnail') {
        const reader = new FileReader();
        reader.onloadend = () => {
          setThumbnailPreview(reader.result);
          showToast('Thumbnail loaded successfully! 🖼️', 'success');
        };
        reader.readAsDataURL(file);
      } else if (name === 'videoFile') {
        setVideoPreview({ name: file.name, size: file.size, url: URL.createObjectURL(file) });
        showToast('Video loaded successfully! 🎥', 'success');
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleDrag = (e, type) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      if (type === 'video') {
        setVideoDragActive(true);
      } else if (type === 'thumbnail') {
        setThumbnailDragActive(true);
      }
    } else if (e.type === "dragleave") {
      if (type === 'video') {
        setVideoDragActive(false);
      } else if (type === 'thumbnail') {
        setThumbnailDragActive(false);
      }
    }
  };

  const handleDrop = (e, type) => {
    e.preventDefault();
    e.stopPropagation();
    setVideoDragActive(false);
    setThumbnailDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      
      if (type === 'video') {
        if (file.type.startsWith('video/')) {
          setFormData({ ...formData, videoFile: file });
          setVideoPreview({ name: file.name, size: file.size, url: URL.createObjectURL(file) });
          showToast('Video loaded successfully! 🎥', 'success');
        } else {
          showToast('Please upload a valid video file (MP4, WebM, or OGG)');
        }
      } else if (type === 'thumbnail') {
        if (file.type.startsWith('image/')) {
          setFormData({ ...formData, thumbnail: file });
          const reader = new FileReader();
          reader.onloadend = () => {
            setThumbnailPreview(reader.result);
            showToast('Thumbnail loaded successfully! 🖼️', 'success');
          };
          reader.readAsDataURL(file);
        } else {
          showToast('Please upload a valid image file (PNG, JPG, or WebP)');
        }
      }
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setUploading(true);

    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('videoFile', formData.videoFile);
    data.append('thumbnail', formData.thumbnail);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 500);

      await videoService.uploadVideo(data);
      clearInterval(progressInterval);
      setProgress(100);
      
      showToast('Video uploaded successfully! 🎉', 'success');
      
      setTimeout(() => {
        if (onSuccess) onSuccess();
        if (onClose) onClose();
      }, 500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload video');
      showToast(err.response?.data?.message || 'Failed to upload video. Please try again.');
      setProgress(0);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-1000 p-4 animate-fadeIn" onClick={onClose}>
      <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-4xl w-full max-h-[95vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-900 sticky top-0 bg-zinc-950/95 backdrop-blur-xl z-10">
          <h2 className="text-2xl font-bold text-white">Upload Video</h2>
          <button className="text-zinc-500 hover:text-white text-3xl leading-none transition-colors hover:rotate-90 transform duration-300" onClick={onClose}>×</button>
        </div>

        {error && (
          <div className="mx-6 mt-4 p-4 bg-white/5 border border-white/10 rounded-xl text-white text-sm flex items-start gap-3">
            <span className="text-xl">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Video Upload Area */}
          <div>
            <label className="block text-zinc-400 mb-3 text-sm font-semibold">Video File *</label>
            {!videoPreview ? (
              <div
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer overflow-hidden ${
                  videoDragActive
                    ? 'border-white bg-white/5 shadow-lg shadow-white/10' 
                    : 'border-zinc-800 hover:border-zinc-700 bg-black hover:bg-zinc-950'
                }`}
                onDragEnter={(e) => handleDrag(e, 'video')}
                onDragLeave={(e) => handleDrag(e, 'video')}
                onDragOver={(e) => handleDrag(e, 'video')}
                onDrop={(e) => handleDrop(e, 'video')}
                onClick={() => videoInputRef.current?.click()}
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="text-7xl hover:scale-110 transition-transform">
                    🎥
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Click to upload or drag and drop</p>
                    <p className="text-zinc-500 text-sm">MP4, WebM, or OGG (Max 100MB)</p>
                  </div>
                </div>
                <input
                  ref={videoInputRef}
                  type="file"
                  name="videoFile"
                  onChange={handleChange}
                  accept="video/*"
                  required
                  className="hidden"
                />
              </div>
            ) : (
              <div className="relative border border-zinc-900 rounded-2xl p-6 bg-zinc-950">
                <div className="flex items-start gap-4">
                  <div className="w-32 h-20 bg-black rounded-xl overflow-hidden flex-shrink-0 border border-zinc-800">
                    <video src={videoPreview.url} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold truncate mb-1">{videoPreview.name}</p>
                    <p className="text-zinc-500 text-sm">{formatFileSize(videoPreview.size)}</p>
                    {uploading && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-zinc-500">Uploading...</span>
                          <span className="text-xs font-semibold text-white">{progress}%</span>
                        </div>
                        <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden">
                          <div 
                            className="bg-white h-2 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  {!uploading && (
                    <button
                      type="button"
                      onClick={() => {
                        setVideoPreview(null);
                        setFormData({ ...formData, videoFile: null });
                      }}
                      className="text-zinc-500 hover:text-white transition-colors"
                    >
                      <span className="text-2xl">×</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Thumbnail Upload Area */}
          <div>
            <label className="block text-zinc-400 mb-3 text-sm font-semibold">Thumbnail *</label>
            {!thumbnailPreview ? (
              <div
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer overflow-hidden ${
                  thumbnailDragActive
                    ? 'border-white bg-white/5 shadow-lg shadow-white/10' 
                    : 'border-zinc-800 hover:border-zinc-700 bg-black hover:bg-zinc-950'
                }`}
                onDragEnter={(e) => handleDrag(e, 'thumbnail')}
                onDragLeave={(e) => handleDrag(e, 'thumbnail')}
                onDragOver={(e) => handleDrag(e, 'thumbnail')}
                onDrop={(e) => handleDrop(e, 'thumbnail')}
                onClick={() => thumbnailInputRef.current?.click()}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="text-6xl hover:scale-110 transition-transform">
                    🖼️
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Upload Thumbnail</p>
                    <p className="text-zinc-500 text-sm">PNG, JPG or WEBP (Recommended: 1280x720)</p>
                  </div>
                </div>
                <input
                  ref={thumbnailInputRef}
                  type="file"
                  name="thumbnail"
                  onChange={handleChange}
                  accept="image/*"
                  required
                  className="hidden"
                />
              </div>
            ) : (
              <div className="relative border border-zinc-900 rounded-2xl p-4 bg-zinc-950">
                <div className="flex items-center gap-4">
                  <div className="w-40 h-24 bg-black rounded-xl overflow-hidden flex-shrink-0 border border-zinc-800">
                    <img src={thumbnailPreview} alt="Thumbnail preview" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold mb-1">Thumbnail uploaded</p>
                    <p className="text-zinc-500 text-sm">Looking good! 👍</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setThumbnailPreview(null);
                      setFormData({ ...formData, thumbnail: null });
                    }}
                    className="text-zinc-500 hover:text-white transition-colors"
                  >
                    <span className="text-2xl">×</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Title Input */}
          <div>
            <label className="block text-zinc-400 mb-3 text-sm font-semibold">Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter an engaging title for your video"
              className="w-full bg-black border border-zinc-800 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all placeholder:text-zinc-700 hover:border-zinc-700"
            />
          </div>

          {/* Description Input */}
          <div>
            <label className="block text-zinc-400 mb-3 text-sm font-semibold">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Tell viewers about your video..."
              className="w-full bg-black border border-zinc-800 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all resize-none placeholder:text-zinc-700 hover:border-zinc-700"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end pt-4 border-t border-zinc-900">
            <button 
              type="button" 
              onClick={onClose} 
              disabled={uploading}
              className="px-6 py-3 bg-zinc-900 text-white rounded-xl text-sm font-semibold hover:bg-zinc-800 border border-zinc-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={uploading || !formData.videoFile || !formData.thumbnail} 
              className="px-6 py-3 bg-white text-black rounded-xl text-sm font-semibold hover:bg-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {uploading && <Spinner size="sm" />}
              {uploading ? 'Uploading...' : 'Publish Video'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadVideo;

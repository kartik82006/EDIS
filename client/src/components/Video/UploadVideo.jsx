import { useState } from 'react';
import { videoService } from '../../services/videoService';
import Spinner from '../Loading/Spinner';

const UploadVideo = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoFile: null,
    thumbnail: null,
  });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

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
    setUploading(true);
    setProgress(0);

    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('videoFile', formData.videoFile);
    data.append('thumbnail', formData.thumbnail);

    try {
      await videoService.uploadVideo(data);
      setProgress(100);
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload video');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[1000] p-4" onClick={onClose}>
      <div className="bg-[#1f1f1f] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-[#3a3a3a]">
          <h2 className="text-2xl font-bold text-white">Upload Video</h2>
          <button className="text-gray-400 hover:text-white text-3xl leading-none transition-colors" onClick={onClose}>×</button>
        </div>

        {error && <div className="mx-6 mt-4 p-3 bg-red-500/20 border border-red-500 rounded text-red-500 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-5">
            <label className="block text-white mb-2 text-sm font-semibold">Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-red-600 transition-colors"
            />
          </div>

          <div className="mb-5">
            <label className="block text-white mb-2 text-sm font-semibold">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-red-600 transition-colors resize-none"
            />
          </div>

          <div className="mb-5">
            <label className="block text-white mb-2 text-sm font-semibold">Video File *</label>
            <input
              type="file"
              name="videoFile"
              onChange={handleChange}
              accept="video/*"
              required
              className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-gray-400 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-red-600 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-red-600 file:text-white hover:file:bg-red-700 file:cursor-pointer"
            />
          </div>

          <div className="mb-6">
            <label className="block text-white mb-2 text-sm font-semibold">Thumbnail *</label>
            <input
              type="file"
              name="thumbnail"
              onChange={handleChange}
              accept="image/*"
              required
              className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-gray-400 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-red-600 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-red-600 file:text-white hover:file:bg-red-700 file:cursor-pointer"
            />
          </div>

          {uploading && (
            <div className="mb-4">
              <div className="w-full bg-[#3a3a3a] rounded-full h-2">
                <div className="bg-red-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
              </div>
              <p className="text-gray-400 text-sm text-center mt-2">Uploading... {progress}%</p>
            </div>
          )}

          <div className="flex gap-3 justify-end">
            <button type="button" onClick={onClose} className="px-6 py-2.5 bg-[#272727] text-white rounded-3xl text-sm font-semibold hover:bg-[#3a3a3a] transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={uploading} className="px-6 py-2.5 bg-red-600 text-white rounded-3xl text-sm font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
              {uploading && <Spinner size="sm" />}
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadVideo;

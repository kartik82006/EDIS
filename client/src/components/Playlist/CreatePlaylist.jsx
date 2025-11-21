import { useState } from 'react';
import { playlistService } from '../../services/playlistService';

const CreatePlaylist = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await playlistService.createPlaylist(formData);
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create playlist');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[1000] p-4" onClick={onClose}>
      <div className="bg-[#1f1f1f] rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-[#3a3a3a]">
          <h2 className="text-2xl font-bold text-white">Create New Playlist</h2>
          <button className="text-gray-400 hover:text-white text-3xl leading-none transition-colors" onClick={onClose}>×</button>
        </div>

        {error && <div className="mx-6 mt-4 p-3 bg-red-500/20 border border-red-500 rounded text-red-500 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-5">
            <label className="block text-white mb-2 text-sm font-semibold">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter playlist name"
              className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-red-600 transition-colors"
            />
          </div>

          <div className="mb-6">
            <label className="block text-white mb-2 text-sm font-semibold">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe your playlist"
              className="w-full bg-[#0f0f0f] border border-[#3a3a3a] text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-red-600 transition-colors resize-none"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button type="button" onClick={onClose} className="px-6 py-2.5 bg-[#272727] text-white rounded-3xl text-sm font-semibold hover:bg-[#3a3a3a] transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="px-6 py-2.5 bg-red-600 text-white rounded-3xl text-sm font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Creating...' : 'Create Playlist'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePlaylist;

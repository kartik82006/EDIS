import { useState } from 'react';
import { playlistService } from '../../services/playlistService';
import { useToast } from '../../contexts/ToastContext';

const CreatePlaylist = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { showToast } = useToast();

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
      showToast('Playlist created successfully! 📋', 'success');
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to create playlist';
      setError(errorMsg);
      showToast(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[1000] p-4" onClick={onClose}>
      <div className="bg-zinc-950 rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-zinc-900" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-zinc-900">
          <h2 className="text-2xl font-bold text-white">Create New Playlist</h2>
          <button className="text-zinc-500 hover:text-white text-3xl leading-none transition-colors" onClick={onClose}>×</button>
        </div>

        {error && <div className="mx-6 mt-4 p-3 bg-white/5 border border-white/10 rounded text-white text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-5">
            <label className="block text-zinc-400 mb-2 text-sm font-semibold">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter playlist name"
              className="w-full bg-black border border-zinc-900 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-white transition-colors placeholder:text-zinc-700"
            />
          </div>

          <div className="mb-6">
            <label className="block text-zinc-400 mb-2 text-sm font-semibold">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe your playlist"
              className="w-full bg-black border border-zinc-900 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-white transition-colors resize-none placeholder:text-zinc-700"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button type="button" onClick={onClose} className="px-6 py-2.5 bg-zinc-900 text-white rounded-3xl text-sm font-semibold hover:bg-zinc-800 border border-zinc-800 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="px-6 py-2.5 bg-white text-black rounded-3xl text-sm font-semibold hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Creating...' : 'Create Playlist'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePlaylist;

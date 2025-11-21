import { useState, useEffect } from 'react';
import { commentService } from '../../services/commentService';
import { useAppSelector } from '../../store/hooks';
import { CommentListSkeleton } from '../Loading/CommentSkeleton';
import Spinner from '../Loading/Spinner';
import { useToast } from '../../contexts/ToastContext';

const CommentSection = ({ videoId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAppSelector((state) => state.auth);
  const { showToast } = useToast();

  useEffect(() => {
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId]);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const response = await commentService.getVideoComments(videoId);
      setComments(response.data?.docs || []);
    } catch (error) {
      console.error('Failed to fetch comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      const response = await commentService.addComment(videoId, newComment);
      setComments([response.data.data, ...comments]);
      setNewComment('');
      showToast('Comment posted successfully! 💬', 'success');
    } catch (error) {
      console.error('Failed to add comment:', error);
      showToast('Failed to post comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await commentService.deleteComment(commentId);
      setComments(comments.filter((c) => c._id !== commentId));
      showToast('Comment deleted successfully', 'success');
    } catch (error) {
      console.error('Failed to delete comment:', error);
      showToast('Failed to delete comment. Please try again.');
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-6 text-white">{comments.length} Comments</h3>

      {user && (
        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
          <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 bg-transparent border-b border-zinc-900 text-white px-2 py-2 text-sm focus:outline-none focus:border-white transition-colors placeholder:text-zinc-600"
          />
          <button
            type="submit"
            disabled={submitting || !newComment.trim()}
            className="px-4 py-2 bg-white text-black rounded-3xl text-sm font-semibold hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {submitting && <Spinner size="sm" />}
            {submitting ? 'Posting...' : 'Comment'}
          </button>
        </form>
      )}

      {loading ? (
        <CommentListSkeleton count={5} />
      ) : (
        <div className="space-y-6 animate-fadeIn">
          {comments.map((comment) => (
            <div key={comment._id} className="flex gap-3">
              <img
                src={comment.owner?.avatar}
                alt={comment.owner?.username}
                className="w-10 h-10 rounded-full object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm text-white">{comment.owner?.username}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-gray-300 mb-2">{comment.content}</p>
                {user && user._id === comment.owner?._id && (
                  <button
                    className="text-xs text-gray-400 hover:text-white transition-colors"
                    onClick={() => handleDelete(comment._id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentSection;

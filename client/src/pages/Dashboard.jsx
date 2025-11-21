import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardService } from '../services/dashboardService';
import Spinner from '../components/Loading/Spinner';
import GridPattern from '../components/UI/GridPattern';
import GlowCard from '../components/UI/GlowCard';
import FloatingParticles from '../components/UI/FloatingParticles';
import { Card, CardContent, CardHeader, CardTitle } from '../components/UI/Card';
import { Badge } from '../components/UI/Badge';
import { Button } from '../components/UI/Button';
import { GradientText, GlassCard } from '../components/UI/Layout';
import { Separator } from '../components/UI/Separator';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardService.getChannelStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      // Set default stats on error
      setStats({
        totalVideos: 0,
        totalViews: 0,
        totalSubscribers: 0,
        totalLikes: 0
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <Spinner size="xl" className="mx-auto mb-4" />
          <p className="text-gray-400 text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const hasNoContent = !stats || (stats.totalVideos === 0 && stats.totalViews === 0 && stats.totalSubscribers === 0);

  return (
    <div className="relative max-w-7xl mx-auto p-6">
      <FloatingParticles />
      <GridPattern className="opacity-50" />
      
      <div className="relative z-10 animate-fadeIn">
        {/* Header with Gradient Text */}
        <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-3">
              Channel Dashboard
            </h1>
            <p className="text-gray-400 text-lg">Track your channel's growth and engagement</p>
          </div>
          <Link 
            to="/"
            className="group relative px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-semibold overflow-hidden no-underline flex items-center gap-2"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            <span className="relative z-10">📹</span>
            <span className="relative z-10">Upload New Video</span>
          </Link>
        </div>

        {/* Stats Cards with Glow Effect */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <GlowCard glowColor="red">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-5xl filter drop-shadow-lg">📹</div>
                <div className={`text-xs px-3 py-1.5 rounded-full font-semibold ${stats?.totalVideos > 0 ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'}`}>
                  {stats?.totalVideos > 0 ? 'Active' : 'Start'}
                </div>
              </div>
              <div className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-300">
                {stats?.totalVideos || 0}
              </div>
              <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Videos</div>
            </div>
          </GlowCard>

          <GlowCard glowColor="blue">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-5xl filter drop-shadow-lg">👁️</div>
                <div className={`text-xs px-3 py-1.5 rounded-full font-semibold ${stats?.totalViews > 0 ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'}`}>
                  {stats?.totalViews > 0 ? 'Growing' : 'Pending'}
                </div>
              </div>
              <div className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-300">
                {stats?.totalViews?.toLocaleString() || 0}
              </div>
              <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Views</div>
            </div>
          </GlowCard>

          <GlowCard glowColor="purple">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-5xl filter drop-shadow-lg">👥</div>
                <div className={`text-xs px-3 py-1.5 rounded-full font-semibold ${stats?.totalSubscribers > 0 ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'}`}>
                  {stats?.totalSubscribers > 0 ? 'Building' : 'New'}
                </div>
              </div>
              <div className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-300">
                {stats?.totalSubscribers?.toLocaleString() || 0}
              </div>
              <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">Subscribers</div>
            </div>
          </GlowCard>

          <GlowCard glowColor="pink">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-5xl filter drop-shadow-lg">❤️</div>
                <div className={`text-xs px-3 py-1.5 rounded-full font-semibold ${stats?.totalLikes > 0 ? 'bg-pink-500/20 text-pink-400 border border-pink-500/30' : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'}`}>
                  {stats?.totalLikes > 0 ? 'Loved' : 'None'}
                </div>
              </div>
              <div className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-300">
                {stats?.totalLikes?.toLocaleString() || 0}
              </div>
              <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Likes</div>
            </div>
          </GlowCard>
        </div>
        </div>

        {/* Empty State or Quick Actions */}
        {hasNoContent ? (
          <div className="relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#0f0f0f] to-[#1a1a1a] rounded-3xl border-2 border-dashed border-[#3a3a3a]/50 p-12">
            <GridPattern className="opacity-30" />
            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <div className="text-7xl mb-8 inline-block animate-bounce">🎬</div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-4">
                Welcome to Your Channel!
              </h2>
            <p className="text-gray-400 mb-10 text-lg leading-relaxed">
              You haven't published any content yet. Start your journey by uploading your first video and sharing it with the world!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-300" />
                <div className="relative bg-[#0f0f0f] p-6 rounded-2xl border border-[#2a2a2a]">
                  <div className="text-4xl mb-3">📤</div>
                  <h3 className="text-white font-bold mb-2">Upload Videos</h3>
                  <p className="text-gray-500 text-sm">Share your content with viewers worldwide</p>
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-300" />
                <div className="relative bg-[#0f0f0f] p-6 rounded-2xl border border-[#2a2a2a]">
                  <div className="text-4xl mb-3">📊</div>
                  <h3 className="text-white font-bold mb-2">Track Analytics</h3>
                  <p className="text-gray-500 text-sm">Monitor views, likes, and engagement</p>
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-300" />
                <div className="relative bg-[#0f0f0f] p-6 rounded-2xl border border-[#2a2a2a]">
                  <div className="text-4xl mb-3">🚀</div>
                  <h3 className="text-white font-bold mb-2">Grow Audience</h3>
                  <p className="text-gray-500 text-sm">Build your subscriber base organically</p>
                </div>
              </div>
            </div>

            <Link 
              to="/"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-bold overflow-hidden no-underline text-lg shadow-2xl shadow-red-600/50"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <span className="relative z-10 text-2xl">🎥</span>
              <span className="relative z-10">Upload Your First Video</span>
            </Link>
          </div>
        </div>
      ) : (
        <div>
          {/* Quick Actions with Glow Cards */}
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <Link 
              to="/"
              className="group relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] p-6 rounded-2xl border border-[#2a2a2a] hover:border-red-600/50 transition-all no-underline"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="text-4xl mb-3 transform group-hover:scale-110 group-hover:rotate-3 transition-transform">📤</div>
                <h3 className="text-white font-bold mb-1">Upload Video</h3>
                <p className="text-gray-500 text-sm">Add new content</p>
              </div>
            </Link>

            <Link 
              to="/playlists"
              className="group relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] p-6 rounded-2xl border border-[#2a2a2a] hover:border-blue-600/50 transition-all no-underline"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="text-4xl mb-3 transform group-hover:scale-110 group-hover:rotate-3 transition-transform">📋</div>
                <h3 className="text-white font-bold mb-1">Manage Playlists</h3>
                <p className="text-gray-500 text-sm">Organize your videos</p>
              </div>
            </Link>

            <Link 
              to="/history"
              className="group relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] p-6 rounded-2xl border border-[#2a2a2a] hover:border-purple-600/50 transition-all no-underline"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="text-4xl mb-3 transform group-hover:scale-110 group-hover:rotate-3 transition-transform">🕒</div>
                <h3 className="text-white font-bold mb-1">Watch History</h3>
                <p className="text-gray-500 text-sm">View your activity</p>
              </div>
            </Link>

            <Link 
              to="/liked-videos"
              className="group relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] p-6 rounded-2xl border border-[#2a2a2a] hover:border-pink-600/50 transition-all no-underline"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="text-4xl mb-3 transform group-hover:scale-110 group-hover:rotate-3 transition-transform">💖</div>
                <h3 className="text-white font-bold mb-1">Liked Videos</h3>
                <p className="text-gray-500 text-sm">Your favorites</p>
              </div>
            </Link>
          </div>

          {/* Channel Tips with Glassmorphism */}
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5 rounded-3xl border border-[#2a2a2a] p-8 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 opacity-50" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-6 flex items-center gap-3">
                <span className="text-4xl">💡</span>
                Tips to Grow Your Channel
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4 group">
                  <div className="text-3xl transform group-hover:scale-110 transition-transform">✅</div>
                  <div>
                    <h3 className="text-white font-bold mb-2 text-lg">Post Consistently</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Regular uploads keep your audience engaged</p>
                  </div>
                </div>
                <div className="flex gap-4 group">
                  <div className="text-3xl transform group-hover:scale-110 transition-transform">✅</div>
                  <div>
                    <h3 className="text-white font-bold mb-2 text-lg">Engage with Viewers</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Respond to comments and build community</p>
                  </div>
                </div>
                <div className="flex gap-4 group">
                  <div className="text-3xl transform group-hover:scale-110 transition-transform">✅</div>
                  <div>
                    <h3 className="text-white font-bold mb-2 text-lg">Optimize Thumbnails</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Eye-catching thumbnails increase click rates</p>
                  </div>
                </div>
                <div className="flex gap-4 group">
                  <div className="text-3xl transform group-hover:scale-110 transition-transform">✅</div>
                  <div>
                    <h3 className="text-white font-bold mb-2 text-lg">Quality Content</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Focus on value and entertainment</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
        </div>

  );
};

export default Dashboard;

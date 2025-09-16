import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Calendar, Crown, Zap, BarChart3, Clock, Award } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Plugins Created', value: '24', icon: Zap, color: 'text-blue-400' },
    { label: 'Messages Sent', value: '1,247', icon: BarChart3, color: 'text-green-400' },
    { label: 'Hours Saved', value: '156', icon: Clock, color: 'text-purple-400' },
    { label: 'Achievements', value: '8', icon: Award, color: 'text-yellow-400' }
  ];

  const recentActivity = [
    { action: 'Created plugin "PDF Converter"', time: '2 hours ago', type: 'plugin' },
    { action: 'Analyzed YouTube video', time: '5 hours ago', type: 'youtube' },
    { action: 'Tracked Amazon product price', time: '1 day ago', type: 'amazon' },
    { action: 'Created plugin "Text Summarizer"', time: '2 days ago', type: 'plugin' },
    { action: 'Upgraded to Pro plan', time: '1 week ago', type: 'billing' }
  ];

  const achievements = [
    { name: 'Plugin Master', description: 'Created 10+ plugins', earned: true, icon: '🏆' },
    { name: 'Early Adopter', description: 'Joined in the first month', earned: true, icon: '🚀' },
    { name: 'Power User', description: 'Sent 1000+ messages', earned: true, icon: '⚡' },
    { name: 'Automation Expert', description: 'Saved 100+ hours', earned: true, icon: '🤖' },
    { name: 'Community Helper', description: 'Helped 50+ users', earned: false, icon: '🤝' },
    { name: 'Innovation Leader', description: 'Created viral plugin', earned: false, icon: '💡' }
  ];

  const getPlanBadge = (plan: string) => {
    const badges = {
      free: { color: 'bg-gray-600', text: 'Free' },
      pro: { color: 'bg-blue-600', text: 'Pro' },
      enterprise: { color: 'bg-purple-600', text: 'Enterprise' }
    };
    return badges[plan as keyof typeof badges] || badges.free;
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'plugin': return '🔧';
      case 'youtube': return '📺';
      case 'amazon': return '🛒';
      case 'billing': return '💳';
      default: return '📝';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <User className="w-12 h-12 text-white" />
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">{user?.name}</h1>
              <p className="text-blue-100 mb-4">{user?.email}</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getPlanBadge(user?.plan || 'free').color}`}>
                  <Crown className="w-4 h-4 inline mr-1" />
                  {getPlanBadge(user?.plan || 'free').text}
                </div>
                <div className="flex items-center text-blue-100">
                  <Calendar className="w-4 h-4 mr-2" />
                  Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-900 p-1 rounded-lg">
          {['overview', 'activity', 'achievements'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors capitalize ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-gray-900 p-6 rounded-xl border border-gray-800">
                    <div className="flex items-center justify-between mb-4">
                      <Icon className={`w-8 h-8 ${stat.color}`} />
                      <span className="text-2xl font-bold text-white">{stat.value}</span>
                    </div>
                    <p className="text-gray-400">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Usage Chart Placeholder */}
            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-semibold text-white mb-4">Usage Overview</h3>
              <div className="h-64 bg-gray-800 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Usage analytics coming soon</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
                  <div className="text-2xl">{getActivityIcon(activity.type)}</div>
                  <div className="flex-1">
                    <p className="text-white">{activity.action}</p>
                    <p className="text-gray-400 text-sm">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
              <h3 className="text-xl font-semibold text-white mb-6">Achievements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border transition-colors ${
                      achievement.earned
                        ? 'bg-green-900/20 border-green-500/50'
                        : 'bg-gray-800 border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{achievement.icon}</span>
                      <h4 className={`font-semibold ${achievement.earned ? 'text-green-400' : 'text-gray-400'}`}>
                        {achievement.name}
                      </h4>
                    </div>
                    <p className="text-gray-400 text-sm">{achievement.description}</p>
                    {achievement.earned && (
                      <div className="mt-2">
                        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">
                          Earned
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Section */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
              <h3 className="text-xl font-semibold text-white mb-6">Progress to Next Achievement</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Community Helper</span>
                    <span className="text-gray-400">23/50 users helped</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '46%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Innovation Leader</span>
                    <span className="text-gray-400">0/1 viral plugins</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
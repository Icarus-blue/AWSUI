import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, ShoppingCart, Youtube, Zap, Plus, Settings, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activePlugin: string;
  onPluginChange: (plugin: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activePlugin, onPluginChange }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const plugins = [
    { id: 'chat', name: 'General Chat', icon: MessageCircle, description: 'AI Assistant' },
    { id: 'amazon', name: 'Amazon Bot', icon: ShoppingCart, description: 'Product search & tracking' },
    { id: 'youtube', name: 'YouTube Analyzer', icon: Youtube, description: 'Video analysis & insights' },
    { id: 'plugins', name: 'Plugin Creator', icon: Zap, description: 'Create custom tools' },
  ];

  const handleSettings = () => {
    navigate('/settings');
    onClose();
  };

  const handleProfile = () => {
    navigate('/profile');
    onClose();
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 transition-opacity z-40 lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 bg-gray-950 border-r border-gray-800 transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">VPREME AI</h1>
                <p className="text-sm text-gray-400">Automation Platform</p>
              </div>
            </div>
          </div>

          {/* New Chat Button */}
          <div className="p-4">
            <button className="w-full flex items-center gap-3 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors group">
              <Plus className="w-5 h-5 text-gray-400 group-hover:text-white" />
              <span className="text-gray-300 group-hover:text-white font-medium">New Chat</span>
            </button>
          </div>

          {/* Plugin List */}
          <div className="flex-1 px-4 pb-4 space-y-2 overflow-y-auto">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 mb-4">Plugins</h2>
            {plugins.map((plugin) => {
              const Icon = plugin.icon;
              const isActive = activePlugin === plugin.id;
              
              return (
                <button
                  key={plugin.id}
                  onClick={() => onPluginChange(plugin.id)}
                  className={`w-full flex items-start gap-3 px-4 py-3 rounded-xl transition-all group ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'hover:bg-gray-800 text-gray-300 hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 mt-0.5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                  <div className="text-left">
                    <div className={`font-medium ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                      {plugin.name}
                    </div>
                    <div className={`text-xs ${isActive ? 'text-blue-100' : 'text-gray-500 group-hover:text-gray-400'}`}>
                      {plugin.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-gray-800 space-y-2">
            <button 
              onClick={handleSettings}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl transition-colors group"
            >
              <Settings className="w-5 h-5 text-gray-400 group-hover:text-white" />
              <span className="text-gray-300 group-hover:text-white">Settings</span>
            </button>
            <button 
              onClick={handleProfile}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl transition-colors group"
            >
              <User className="w-5 h-5 text-gray-400 group-hover:text-white" />
              <span className="text-gray-300 group-hover:text-white">Profile</span>
            </button>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl transition-colors group"
            >
              <LogOut className="w-5 h-5 text-gray-400 group-hover:text-white" />
              <span className="text-gray-300 group-hover:text-white">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
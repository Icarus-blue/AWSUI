import React from 'react';
import { Menu, ShoppingCart, Youtube, Zap, MessageCircle } from 'lucide-react';

interface ChatHeaderProps {
  onMenuClick: () => void;
  activePlugin: string;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ onMenuClick, activePlugin }) => {
  const getPluginInfo = () => {
    switch (activePlugin) {
      case 'amazon':
        return {
          icon: ShoppingCart,
          title: 'Amazon Bot',
          subtitle: 'Product search, price tracking & deals'
        };
      case 'youtube':
        return {
          icon: Youtube,
          title: 'YouTube Analyzer',
          subtitle: 'Video insights & content optimization'
        };
      case 'plugins':
        return {
          icon: Zap,
          title: 'Plugin Creator',
          subtitle: 'Create custom AI tools instantly'
        };
      default:
        return {
          icon: MessageCircle,
          title: 'VPREME AI',
          subtitle: 'Your intelligent assistant'
        };
    }
  };

  const { icon: Icon, title, subtitle } = getPluginInfo();

  return (
    <header className="bg-gray-950 border-b border-gray-800 px-4 py-4">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">{title}</h1>
            <p className="text-sm text-gray-400">{subtitle}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;
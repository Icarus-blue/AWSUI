import React from 'react';
import { User, Bot, ShoppingCart, Youtube, Zap } from 'lucide-react';

export interface Message {
  id: string;
  content: string;
  type: 'user' | 'bot';
  plugin?: string;
  timestamp: Date;
  data?: any;
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const getPluginIcon = () => {
    switch (message.plugin) {
      case 'amazon':
        return <ShoppingCart className="w-4 h-4" />;
      case 'youtube':
        return <Youtube className="w-4 h-4" />;
      case 'plugins':
        return <Zap className="w-4 h-4" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  const getPluginName = () => {
    switch (message.plugin) {
      case 'amazon':
        return 'Amazon Bot';
      case 'youtube':
        return 'YouTube Analyzer';
      case 'plugins':
        return 'Plugin Creator';
      default:
        return 'VPREME AI';
    }
  };

  const renderContent = () => {
    if (message.data?.metadata) {
      // YouTube analysis response
      return (
        <div className="space-y-4">
          <div className="text-gray-100">{message.content}</div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">Video Metadata</h3>
            <div className="text-sm text-gray-300 space-y-1">
              <div><span className="text-gray-400">Title:</span> {message.data.metadata.title}</div>
              <div><span className="text-gray-400">Views:</span> {parseInt(message.data.metadata.views).toLocaleString()}</div>
              <div><span className="text-gray-400">Duration:</span> {message.data.metadata.durationSec}s</div>
            </div>
          </div>
        </div>
      );
    }

    return <div className="text-gray-100 whitespace-pre-wrap">{message.content}</div>;
  };

  return (
    <div className={`flex gap-4 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        message.type === 'user' 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-700 text-gray-300'
      }`}>
        {message.type === 'user' ? <User className="w-4 h-4" /> : getPluginIcon()}
      </div>
      
      <div className={`flex-1 max-w-3xl ${message.type === 'user' ? 'text-right' : ''}`}>
        {message.type === 'bot' && (
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-gray-400">{getPluginName()}</span>
          </div>
        )}
        
        <div className={`inline-block px-4 py-3 rounded-2xl ${
          message.type === 'user'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-800 border border-gray-700'
        }`}>
          {renderContent()}
        </div>
        
        <div className={`text-xs text-gray-500 mt-1 ${message.type === 'user' ? 'text-right' : ''}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
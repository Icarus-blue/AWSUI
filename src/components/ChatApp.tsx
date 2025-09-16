import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './Sidebar';
import ChatHeader from './ChatHeader';
import ChatMessage, { Message } from './ChatMessage';
import ChatInput from './ChatInput';
import LoadingIndicator from './LoadingIndicator';
import { ApiService } from '../services/api';

const ChatApp: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePlugin, setActivePlugin] = useState('chat');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Welcome to VPREME AI! I\'m your intelligent automation platform. I can help you with:\n\n• **Amazon Bot** - Search products, track prices, and find deals\n• **YouTube Analyzer** - Get insights and optimization tips for videos\n• **Plugin Creator** - Create custom AI tools instantly with natural language\n\nWhat would you like to do today?',
      type: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      type: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      let response;
      
      // Route to appropriate API based on active plugin and content
      if (activePlugin === 'youtube' || content.includes('youtube.com') || content.includes('youtu.be')) {
        response = await ApiService.analyzeYouTubeVideo(content);
      } else if (activePlugin === 'amazon' || content.toLowerCase().includes('product') || content.toLowerCase().includes('price')) {
        response = await ApiService.searchAmazonProducts(content);
      } else if (activePlugin === 'plugins' || content.toLowerCase().includes('create') || content.toLowerCase().includes('plugin')) {
        response = await ApiService.createPlugin(content);
      } else {
        response = await ApiService.sendChatMessage(content, messages.slice(-10).map(m => ({
          role: m.type === 'user' ? 'user' : 'assistant',
          content: m.content
        })));
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response.reply || response.error || 'I apologize, but I encountered an error processing your request.',
        type: 'bot',
        plugin: activePlugin,
        timestamp: new Date(),
        data: response.metadata ? { metadata: response.metadata } : undefined,
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
        type: 'bot',
        plugin: activePlugin,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePluginChange = (plugin: string) => {
    setActivePlugin(plugin);
    setSidebarOpen(false);
    
    // Add a context message when switching plugins
    if (plugin !== 'chat') {
      const contextMessage: Message = {
        id: Date.now().toString(),
        content: getPluginWelcomeMessage(plugin),
        type: 'bot',
        plugin: plugin,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, contextMessage]);
    }
  };

  const getPluginWelcomeMessage = (plugin: string) => {
    switch (plugin) {
      case 'amazon':
        return 'Amazon Bot activated! I can help you search for products, track prices, find deals, and manage your shopping needs. What are you looking for?';
      case 'youtube':
        return 'YouTube Analyzer ready! Share a YouTube URL with me and I\'ll provide detailed analysis including hook strength, pacing, optimization suggestions, and audience insights.';
      case 'plugins':
        return 'Plugin Creator online! Describe any tool or functionality you need in natural language (like "Convert PDF to DOC" or "Summarize text"), and I\'ll create it for you instantly.';
      default:
        return 'How can I assist you today?';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        activePlugin={activePlugin}
        onPluginChange={handlePluginChange}
      />
      
      <div className="flex-1 flex flex-col lg:ml-80">
        <ChatHeader 
          onMenuClick={() => setSidebarOpen(true)}
          activePlugin={activePlugin}
        />
        
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            
            {isLoading && <LoadingIndicator />}
            
            <div ref={messagesEndRef} />
          </div>
        </div>
        
        <ChatInput 
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          activePlugin={activePlugin}
        />
      </div>
    </div>
  );
};

export default ChatApp;
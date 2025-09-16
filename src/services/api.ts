const API_BASE_URL = 'http://localhost:3000';

export interface ChatResponse {
  reply?: string;
  metadata?: any;
  aiSuggestions?: string;
  error?: string;
}

export class ApiService {
  static async sendChatMessage(message: string, history: any[] = []): Promise<ChatResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userMessage: message,
          chatHistory: history
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      return await response.json();
    } catch (error) {
      console.error('Error sending chat message:', error);
      return { error: 'Failed to send message. Please try again.' };
    }
  }

  static async analyzeYouTubeVideo(videoLink: string): Promise<ChatResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/youtube`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ videoLink }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      return {
        reply: data.aiSuggestions,
        metadata: data.metadata,
      };
    } catch (error) {
      console.error('Error analyzing YouTube video:', error);
      return { error: 'Failed to analyze video. Please try again.' };
    }
  }

  static async searchAmazonProducts(query: string): Promise<ChatResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      return { reply: data.message || 'Amazon search completed', metadata: data };
    } catch (error) {
      console.error('Error searching Amazon products:', error);
      return { error: 'Failed to search products. Please try again.' };
    }
  }

  static async createPlugin(description: string): Promise<ChatResponse> {
    // Simulate plugin creation for now
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      return {
        reply: `I've created a plugin for "${description}". This plugin is now available in your toolkit and can be used whenever you need this functionality. The plugin has been integrated into the system and is ready to use.`
      };
    } catch (error) {
      console.error('Error creating plugin:', error);
      return { error: 'Failed to create plugin. Please try again.' };
    }
  }
}
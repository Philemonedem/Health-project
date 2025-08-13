import React, { useState } from 'react';
import { Bot, Lightbulb, AlertTriangle, Heart, Send } from 'lucide-react';
import { aiHealthAssistant } from '../../services/aiService';

interface AIHealthBotProps {
  onSendMessage: (message: string) => void;
  isVisible: boolean;
  onToggle: () => void;
}

export const AIHealthBot: React.FC<AIHealthBotProps> = ({ 
  onSendMessage, 
  isVisible, 
  onToggle 
}) => {
  const [input, setInput] = useState('');
  const [conversation, setConversation] = useState<Array<{
    type: 'user' | 'ai';
    message: string;
    urgency?: 'low' | 'medium' | 'high';
    suggestions?: string[];
    recommendedActions?: string[];
    timestamp: Date;
  }>>([
    {
      type: 'ai',
      message: "Hello! I'm your AI health assistant. I can help analyze symptoms, provide health information, and guide you to appropriate care. How can I assist you today?",
      suggestions: [
        "I have symptoms to discuss",
        "General health question",
        "Emergency guidance",
        "Health tips"
      ],
      timestamp: new Date()
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      type: 'user' as const,
      message: input,
      timestamp: new Date()
    };

    // Get AI response
    const aiResponse = aiHealthAssistant.analyzeMessage(input);
    const aiMessage = {
      type: 'ai' as const,
      message: aiResponse.message,
      urgency: aiResponse.urgency,
      suggestions: aiResponse.suggestions,
      recommendedActions: aiResponse.recommendedActions,
      timestamp: new Date()
    };

    setConversation(prev => [...prev, userMessage, aiMessage]);
    setInput('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  const handleQuickAction = (action: string) => {
    if (action === "Health tips") {
      const tips = aiHealthAssistant.generateHealthTips();
      const tipMessage = {
        type: 'ai' as const,
        message: `Here are some daily health tips:\n\n${tips.slice(0, 5).map((tip, i) => `${i + 1}. ${tip}`).join('\n')}`,
        suggestions: ["More tips", "Ask about specific topic", "Book consultation"],
        timestamp: new Date()
      };
      setConversation(prev => [...prev, tipMessage]);
    } else if (action === "Emergency guidance") {
      const guidance = aiHealthAssistant.getEmergencyGuidance();
      const emergencyMessage = {
        type: 'ai' as const,
        message: guidance,
        urgency: 'high' as const,
        recommendedActions: ["Call 911", "Go to ER", "Contact doctor"],
        timestamp: new Date()
      };
      setConversation(prev => [...prev, emergencyMessage]);
    } else {
      setInput(action);
    }
  };

  const getUrgencyColor = (urgency?: 'low' | 'medium' | 'high') => {
    switch (urgency) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-blue-500 bg-blue-50';
    }
  };

  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-16 h-16 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all transform hover:scale-110 z-50"
      >
        <Bot className="w-8 h-8 mx-auto" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold">AI Health Assistant</h3>
            <p className="text-xs text-blue-100">Always here to help</p>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="text-white/80 hover:text-white transition-colors"
        >
          ×
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {conversation.map((msg, index) => (
          <div key={index} className={`${msg.type === 'user' ? 'ml-8' : 'mr-8'}`}>
            <div className={`p-3 rounded-lg ${
              msg.type === 'user' 
                ? 'bg-blue-600 text-white ml-auto' 
                : `${getUrgencyColor(msg.urgency)} border-l-4`
            }`}>
              {msg.type === 'ai' && (
                <div className="flex items-center mb-2">
                  <Bot className="w-4 h-4 mr-2 text-blue-600" />
                  <span className="text-xs font-medium text-gray-600">AI Assistant</span>
                  {msg.urgency && (
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                      msg.urgency === 'high' ? 'bg-red-100 text-red-700' :
                      msg.urgency === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {msg.urgency} priority
                    </span>
                  )}
                </div>
              )}
              
              <p className="text-sm whitespace-pre-line">{msg.message}</p>
              
              {msg.recommendedActions && msg.recommendedActions.length > 0 && (
                <div className="mt-3 p-2 bg-white/50 rounded border">
                  <div className="flex items-center mb-2">
                    <AlertTriangle className="w-4 h-4 mr-1 text-orange-600" />
                    <span className="text-xs font-medium text-gray-700">Recommended Actions:</span>
                  </div>
                  <ul className="text-xs space-y-1">
                    {msg.recommendedActions.map((action, i) => (
                      <li key={i} className="flex items-center">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="text-xs text-gray-500 mt-2">
                {msg.timestamp.toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
            </div>

            {/* Suggestions */}
            {msg.suggestions && msg.suggestions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {msg.suggestions.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-xs rounded-full transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="p-3 border-t border-gray-100">
        <div className="flex items-center mb-2">
          <Lightbulb className="w-4 h-4 mr-1 text-yellow-500" />
          <span className="text-xs font-medium text-gray-600">Quick Actions:</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {["Health tips", "Emergency guidance", "Book appointment"].map((action) => (
            <button
              key={action}
              onClick={() => handleQuickAction(action)}
              className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-xs text-blue-700 rounded transition-colors"
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your symptoms or ask a health question..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
'use client';

import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Sparkles } from 'lucide-react';

interface AIChatbotProps {
  onBack: () => void;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function AIChatbot({ onBack }: AIChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    const greeting: Message = {
      id: Date.now(),
      text: "Hi! I'm your AI study assistant. I can help you with study tips, time management, exam preparation, motivation, and more. How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    };
    setMessages([greeting]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getAIResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();

    // Study tips
    if (lowerMsg.includes('study tip') || lowerMsg.includes('how to study')) {
      return "Here are some effective study tips:\n\n1. Use the Pomodoro Technique (25-min focused sessions)\n2. Take regular breaks to stay fresh\n3. Study in a quiet, well-lit environment\n4. Review notes within 24 hours of learning\n5. Teach concepts to others to reinforce learning\n6. Practice active recall and spaced repetition\n\nWould you like more specific advice?";
    }

    // Time management
    if (lowerMsg.includes('time management') || lowerMsg.includes('manage time')) {
      return "Time management is crucial for success! Here's how to improve:\n\n1. Use the Study Manager feature to track your time\n2. Prioritize tasks using the Eisenhower Matrix\n3. Break large tasks into smaller chunks\n4. Set specific goals for each study session\n5. Eliminate distractions during study time\n6. Review your progress daily\n\nConsistency is key!";
    }

    // Motivation
    if (lowerMsg.includes('motivat') || lowerMsg.includes('lazy') || lowerMsg.includes('give up')) {
      return "I understand studying can be tough! Remember:\n\n✨ Every expert was once a beginner\n✨ Small progress is still progress\n✨ Your future self will thank you\n✨ Challenges make you stronger\n\nTake a 5-minute break, drink water, and come back refreshed. You've got this! 💪";
    }

    // Exam preparation
    if (lowerMsg.includes('exam') || lowerMsg.includes('test')) {
      return "Exam preparation strategy:\n\n1. Start early - at least 2 weeks before\n2. Create a study schedule\n3. Focus on understanding, not memorizing\n4. Practice with past papers\n5. Get 7-8 hours of sleep before exam\n6. Eat a healthy breakfast on exam day\n7. Stay calm and confident\n\nRemember: You've prepared well!";
    }

    // Sleep
    if (lowerMsg.includes('sleep') || lowerMsg.includes('tired')) {
      return "Sleep is crucial for learning and memory! Tips:\n\n1. Aim for 7-9 hours per night\n2. Use the Sleep Tracker feature\n3. Avoid screens 1 hour before bed\n4. Keep a consistent sleep schedule\n5. No caffeine after 2 PM\n\nYour brain consolidates memories during sleep. Don't sacrifice it!";
    }

    // Habits
    if (lowerMsg.includes('habit') || lowerMsg.includes('routine')) {
      return "Building good habits takes time! Here's how:\n\n1. Start small - one habit at a time\n2. Use the Habits Tracker feature\n3. Be consistent for 21 days minimum\n4. Reward yourself for progress\n5. Don't break the chain\n6. Focus on progress, not perfection\n\nWhat habit would you like to build?";
    }

    // Focus/Concentration
    if (lowerMsg.includes('focus') || lowerMsg.includes('concentrat') || lowerMsg.includes('distract')) {
      return "Improving focus:\n\n1. Use the Pomodoro Timer in Study Manager\n2. Remove all distractions (phone, social media)\n3. Study in dedicated spaces\n4. Try background music (lo-fi, classical)\n5. Take regular breaks\n6. Stay hydrated\n7. Practice mindfulness meditation\n\nFocus is a muscle - train it daily!";
    }

    // Math/Science
    if (lowerMsg.includes('math') || lowerMsg.includes('science') || lowerMsg.includes('physics') || lowerMsg.includes('chemistry')) {
      return "For math and science subjects:\n\n1. Practice problems daily\n2. Understand concepts, don't just memorize formulas\n3. Watch video lectures (add them in Study Manager)\n4. Form study groups\n5. Teach concepts to others\n6. Use flashcards for formulas\n7. Review mistakes carefully\n\nPractice makes perfect!";
    }

    // Default responses
    const responses = [
      "That's a great question! I recommend breaking it down into smaller, manageable parts. What specific aspect would you like help with?",
      "I'm here to help! For study-related questions, try to be specific about what you need assistance with.",
      "Interesting! Can you provide more details so I can give you better advice?",
      "I can help with study tips, time management, motivation, exam prep, and more. What would you like to know?",
      "Great! Remember to use the Study Manager to track your progress and stay consistent with your goals.",
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const aiResponse = getAIResponse(inputText);
      const aiMessage: Message = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-primary-blue/70 backdrop-blur-sm border-b border-accent-gold/30 p-4 flex items-center">
        <button onClick={onBack} className="text-accent-gold mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center flex-1">
          <Sparkles className="w-6 h-6 text-accent-gold mr-2" />
          <h1 className="text-xl font-bold text-accent-gold">AI Study Assistant</h1>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl p-4 ${
                message.sender === 'user'
                  ? 'bg-accent-gold text-primary-dark'
                  : 'bg-primary-blue/70 text-white border border-accent-gold/30'
              }`}
            >
              <p className="whitespace-pre-line">{message.text}</p>
              <p
                className={`text-xs mt-2 ${
                  message.sender === 'user' ? 'text-primary-dark/70' : 'text-gray-400'
                }`}
              >
                {message.timestamp.toLocaleTimeString('en', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-primary-blue/70 border border-accent-gold/30 rounded-2xl p-4">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-accent-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-accent-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-accent-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-primary-blue/70 backdrop-blur-sm border-t border-accent-gold/30 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me anything about studying..."
            className="flex-1 bg-primary-dark text-white px-4 py-3 rounded-full border border-accent-gold/30 focus:outline-none focus:border-accent-gold"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className="bg-accent-gold text-primary-dark p-3 rounded-full hover:bg-accent-lightgold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}

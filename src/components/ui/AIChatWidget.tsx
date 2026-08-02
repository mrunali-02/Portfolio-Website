import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, RefreshCw } from 'lucide-react';
import { ChatMessage } from '../../types/portfolio';
import { AI_CHAT_FAQS, PERSONAL_INFO } from '../../data/portfolioData';

interface AIChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIChatWidget: React.FC<AIChatWidgetProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hi there! I am **Mrunali AI**, an interactive assistant trained on Mrunali's technical background, projects (like AyurInsight), internships, and 8.64 CGPA IT degree. How can I help you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPrompts: [
        'Tell me about AyurInsight ML project',
        'What internships has Mrunali done?',
        'What is her CGPA & college background?',
        'How can I get in touch to hire her?',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // AI logic response processing
    setTimeout(() => {
      let botResponse = "I'd be happy to share more details about Mrunali! She is a Full Stack & AI developer specializing in React, Node.js, Python, and Machine Learning algorithms. Feel free to reach out via email at mrunalisonje02@gmail.com!";
      const lowerQuery = query.toLowerCase();

      for (const faq of AI_CHAT_FAQS) {
        if (faq.keywords.some((kw) => lowerQuery.includes(kw))) {
          botResponse = faq.response;
          break;
        }
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[92vw] sm:w-[380px] h-[520px] bg-slate-950/95 border border-cyan-500/30 rounded-3xl shadow-[0_10px_50px_rgba(0,243,255,0.3)] backdrop-blur-2xl flex flex-col overflow-hidden animate-fadeIn">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 to-purple-600 p-[1.5px]">
            <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
              Mrunali AI Assistant
              <Sparkles className="w-3 h-3 text-cyan-400" />
            </div>
            <div className="text-[10px] font-mono text-cyan-400/80">Online • AI Trained Profile</div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none shadow-[0_2px_10px_rgba(0,243,255,0.2)]'
                  : 'bg-slate-900/90 border border-white/10 text-slate-200 rounded-bl-none shadow-md'
              }`}
            >
              <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>
              <div className={`mt-1 text-[9px] font-mono opacity-60 text-right`}>
                {msg.timestamp}
              </div>
            </div>

            {/* Suggested Prompts */}
            {msg.suggestedPrompts && (
              <div className="mt-3 flex flex-col gap-1.5 w-full">
                {msg.suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    className="text-left px-3 py-1.5 text-[11px] font-medium text-cyan-300 bg-cyan-950/50 hover:bg-cyan-900/70 border border-cyan-500/30 rounded-xl transition-all duration-200"
                  >
                    💡 {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/60 p-3 rounded-2xl max-w-[120px] border border-white/5">
            <Bot className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span className="animate-pulse">Thinking...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-slate-900/90 border-t border-white/10 flex items-center gap-2"
      >
        <input
          type="text"
          placeholder="Ask anything about Mrunali..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
        />
        <button
          type="submit"
          className="p-2 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white rounded-xl shadow-md transition-transform active:scale-95"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

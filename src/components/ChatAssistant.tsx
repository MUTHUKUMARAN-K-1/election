import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { getElectionAdvice } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your CivicGuide assistant. How can I help you understand the election process today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user' as const, content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    const response = await getElectionAdvice(newMessages);
    setMessages(prev => [...prev, { role: 'assistant', content: response.text }]);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-[500px] overflow-hidden">
      <div className="p-4 bg-slate-900 flex items-center gap-3 text-white">
        <div className="w-8 h-8 rounded-sm bg-brand-blue flex items-center justify-center text-white">
          <Bot size={18} />
        </div>
        <div>
          <h3 className="font-bold text-sm">Interactive Assistant</h3>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">Powered by Gemini AI</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4" aria-live="polite" aria-label="Chat messages">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            role="article"
          >
            <div className={`max-w-[85%] p-4 rounded-lg text-sm border ${
              m.role === 'user' 
                ? 'bg-slate-50 border-slate-200 text-slate-800 rounded-br-none' 
                : 'bg-white border-blue-100 text-slate-700 rounded-bl-none'
            }`}>
              <div className="prose prose-sm prose-slate max-w-none prose-p:leading-relaxed">
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-blue-100 p-4 rounded-lg rounded-bl-none flex items-center gap-2">
              <Loader2 className="animate-spin text-slate-400" size={16} />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Checking facts...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 bg-slate-50 border-t border-slate-200 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about voting..."
          className="flex-1 bg-white border border-slate-200 rounded px-4 py-2 text-sm focus:ring-2 focus:ring-brand-blue/20 outline-none"
          aria-label="Message prompt for CivicGuide"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send message"
          className="px-6 py-2 bg-brand-blue text-white text-xs font-bold uppercase tracking-widest rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}

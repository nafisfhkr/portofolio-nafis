'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Dictionary } from '@/messages/id';
import type { Locale } from '@/lib/i18n/config';

interface ChatWidgetProps {
  locale: Locale;
  copy: Dictionary['chat'];
}

export default function ChatWidget({ locale, copy }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  // State baru untuk mengontrol gelembung sapaan
  const [showWelcome, setShowWelcome] = useState(false);

  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: copy.greeting }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Efek untuk memunculkan gelembung setelah 1.5 detik (biar tidak kaget pas load)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  // Fungsi saat tombol chat / gelembung diklik
  const handleOpenChat = () => {
    setIsOpen(true);
    setShowWelcome(false); // Hilangkan gelembung sapaan
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, locale }),
      });
      
      const data = await response.json();
      if (!response.ok || typeof data.reply !== 'string') throw new Error('Chat request failed');
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: copy.connectionError }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* --- GELEMBUNG SAPAAN (WELCOME BUBBLE) --- */}
      <AnimatePresence>
        {showWelcome && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            onClick={handleOpenChat} // Klik gelembung juga membuka chat
            className="fixed bottom-24 right-6 z-50 max-w-[200px] cursor-pointer hidden md:block"
          >
            <div className="bg-[#15151a] text-[#f1f0f4] px-4 py-3 rounded-xl shadow-xl border border-white/10 relative">
              <p className="text-sm font-medium leading-tight">
                👋 {copy.welcome}
              </p>
              
              {/* Segitiga Panah Bawah */}
              <div className="absolute -bottom-2 right-6 w-4 h-4 bg-[#15151a] transform rotate-45 border-b border-r border-white/10"></div>
              
              {/* Tombol Close Kecil (Opsional: jika user ingin menutup gelembung saja) */}
              <button 
                onClick={(e) => { e.stopPropagation(); setShowWelcome(false); }}
                className="absolute -top-2 -left-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-sm"
                aria-label={copy.close}
              >
                <X size={10} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- TOMBOL UTAMA (ROBOT) --- */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleOpenChat} // Panggil fungsi handleOpenChat
        aria-label={copy.open}
        className={`fixed bottom-6 right-6 z-50 p-4 bg-[#e7ec3c] text-[#111115] rounded-full shadow-lg shadow-[#e7ec3c]/15 transition-all ${isOpen ? 'hidden' : 'flex'} items-center justify-center`}
      >
        <Bot size={28} className="text-[#111115]" />
        
        {/* Titik Merah Notifikasi (Biar makin menarik perhatian) */}
        {showWelcome && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-[#c7aaf3] rounded-full border-2 border-[#0a0a0c] animate-pulse"></span>
        )}
      </motion.button>

      {/* --- MODAL CHAT (TETAP SAMA) --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[350px] h-[500px] bg-[#111115] border border-white/10 text-[#f1f0f4] rounded-2xl shadow-2xl flex flex-col overflow-hidden font-sans ring-1 ring-white/5"
          >
            {/* Header */}
            <div className="p-4 bg-[#19191f] border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#c7aaf3]/15 flex items-center justify-center border border-[#c7aaf3]/25">
                  <Bot size={18} className="text-[#c7aaf3]" />
                </div>
                <div>
                  <h3 className="text-[#f1f0f4] font-bold text-sm">Nafis AI</h3>
                  <span className="text-[10px] text-[#e7ec3c] flex items-center gap-1">
                     {copy.online}
                  </span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-[#a5a3ad] hover:text-white" aria-label={copy.close}>
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#111115]">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-[#c7aaf3] text-[#111115] rounded-tr-none font-medium' 
                      : 'bg-[#1b1b22] text-[#e2e0e8] rounded-tl-none border border-white/10'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                    <div className="bg-[#1b1b22] p-3 rounded-2xl border border-white/10 flex items-center gap-2">
                       <Loader2 size={14} className="animate-spin text-[#a5a3ad]" />
                       <span className="text-xs text-[#a5a3ad]">{copy.typing}</span>
                    </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-[#19191f] border-t border-white/10">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={copy.inputPlaceholder}
                  aria-label={copy.inputPlaceholder}
                  className="flex-1 bg-[#0a0a0c] border border-white/10 rounded-full px-4 py-2 text-sm text-[#f1f0f4] placeholder:text-[#85838f] focus:outline-none focus:border-[#c7aaf3]"
                />
                <button 
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="p-2 bg-[#e7ec3c] text-[#111115] rounded-full disabled:opacity-50"
                  aria-label={copy.send}
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

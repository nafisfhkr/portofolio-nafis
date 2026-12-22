'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2 } from 'lucide-react';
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
            className="fixed bottom-28 right-6 z-50 max-w-[200px] cursor-pointer hidden md:block"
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

      {/* --- TOMBOL UTAMA (ROBOT MASKOT) --- */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        onClick={handleOpenChat} // Panggil fungsi handleOpenChat
        aria-label={copy.open}
        className={`group fixed bottom-5 right-6 z-50 h-20 w-[72px] bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7ec3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c] rounded-xl ${isOpen ? 'hidden' : 'flex'} items-center justify-center`}
      >
        <svg
          viewBox="0 0 44 50"
          className="h-[76px] w-[66px] overflow-visible drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)] transition-[filter] duration-200 group-hover:drop-shadow-[0_12px_26px_rgba(231,236,60,0.34)]"
          aria-hidden="true"
        >
          {/* Antena */}
          <line x1="22" y1="8.5" x2="22" y2="4.2" stroke="#c7aaf3" strokeWidth="2.1" strokeLinecap="round" />
          <motion.circle
            cx="22"
            cy="3.2"
            r="2.2"
            fill="#c7aaf3"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Telinga kiri & kanan */}
          <rect x="6.5" y="15" width="3.2" height="7.5" rx="1.6" fill="#e7ec3c" />
          <rect x="34.3" y="15" width="3.2" height="7.5" rx="1.6" fill="#e7ec3c" />
          {/* Kepala */}
          <rect
            x="9.5"
            y="8.5"
            width="25"
            height="19.5"
            rx="7.5"
            fill="#24242f"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          {/* Visor hitam */}
          <rect x="12.5" y="12" width="19" height="10.5" rx="4.5" fill="#0b0b0f" />
          {/* Mata lime berkedip */}
          <motion.g
            style={{ transformOrigin: '22px 17.2px' }}
            animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
            transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.86, 0.91, 0.96, 1], ease: 'easeInOut' }}
          >
            <rect x="16" y="15" width="3.8" height="4.4" rx="1.9" fill="#e7ec3c" />
            <rect x="24.2" y="15" width="3.8" height="4.4" rx="1.9" fill="#e7ec3c" />
          </motion.g>
          {/* Senyum halus */}
          <path
            d="M19 24.8c1.5 1 4.5 1 6 0"
            fill="none"
            stroke="#c7aaf3"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Leher */}
          <rect x="19" y="28" width="6" height="2.6" rx="1.2" fill="#1b1b24" />
          {/* Lengan kiri */}
          <rect x="7.8" y="31.5" width="4.2" height="10" rx="2.1" fill="#2b2b38" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />
          <circle cx="9.9" cy="41.8" r="1.8" fill="#c7aaf3" />
          {/* Lengan kanan (melambai) */}
          <motion.g
            style={{ transformOrigin: '33px 32.5px' }}
            animate={{ rotate: [0, -18, 6, -14, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
          >
            <rect x="32" y="31.5" width="4.2" height="10" rx="2.1" fill="#2b2b38" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />
            <circle cx="34.1" cy="41.8" r="1.8" fill="#e7ec3c" />
          </motion.g>
          {/* Badan / Torso */}
          <rect
            x="13"
            y="30"
            width="18"
            height="13.5"
            rx="5.2"
            fill="#24242f"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          {/* Chest core */}
          <motion.circle
            cx="22"
            cy="36.8"
            r="2.4"
            fill="#e7ec3c"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Kaki kecil */}
          <rect x="16" y="43.2" width="4.4" height="4.2" rx="2" fill="#1f1f29" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />
          <rect x="23.6" y="43.2" width="4.4" height="4.2" rx="2" fill="#1f1f29" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />
        </svg>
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
                <div className="w-8 h-8 rounded-full bg-[#24242f] flex items-center justify-center border border-[#c7aaf3]/35">
                  <svg viewBox="0 0 40 40" className="h-5 w-5" aria-hidden="true">
                    <line x1="20" y1="9" x2="20" y2="5" stroke="#c7aaf3" strokeWidth="2.6" strokeLinecap="round" />
                    <circle cx="20" cy="4" r="2.6" fill="#c7aaf3" />
                    <rect x="7" y="10" width="26" height="23" rx="8.5" fill="#24242f" />
                    <rect x="10.5" y="14.5" width="19" height="12" rx="5" fill="#0b0b0f" />
                    <rect x="14" y="18" width="4" height="5" rx="2" fill="#e7ec3c" />
                    <rect x="22" y="18" width="4" height="5" rx="2" fill="#e7ec3c" />
                  </svg>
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

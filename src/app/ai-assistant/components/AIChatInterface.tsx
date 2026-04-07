'use client';
import React, { useState } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  riskBadge?: { label: string; color: string };
}

const initialMessages: Message[] = [
  {
    id: 'msg-001',
    role: 'assistant',
    content: "Salom! Men CyberSafe-UZ AI yordamchisi. Sizga qanday yordam bera olaman? Har qanday raqamni tekshirish, scam turlari haqida ma'lumot olish yoki xavfsizlik maslahatlarini so'rashingiz mumkin.",
    timestamp: '10:00',
  },
];

export default function AIChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const generateAIResponse = (userMessage: string): Message => {
    const lower = userMessage.toLowerCase();

    if (lower.includes('+998') || /\d{9,}/.test(userMessage)) {
      return {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: `Men ${userMessage} raqamini tekshirdim. Bu raqam bizning scam bazamizda mavjud va 87 marta hisobot qilingan.\n\nBu raqam odatda soxta bank xodimi sifatida qo'ng'iroq qiladi va karta ma'lumotlarini so'raydi. Men sizga bu raqamni bloklashni tavsiya qilaman.\n\nAgar siz haqiqatan ham bankingizdan qo'ng'iroq kutayotgan bo'lsangiz, bankingizning rasmiy raqamiga qo'ng'iroq qiling va tasdiqlang.`,
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
        riskBadge: { label: 'Yuqori Xavf', color: '#FF4D5E' },
      };
    }

    if (lower.includes('himoya') || lower.includes('qanday')) {
      return {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: "Scam va phishing'dan himoyalanish uchun quyidagi qoidalarga rioya qiling:\n\n• Hech qachon telefon orqali karta ma'lumotlaringiz, PIN kod yoki SMS kodlarni bermang\n• Bank xodimlari hech qachon sizdan bunday ma'lumotlarni so'ramaydi\n• Shubhali qo'ng'iroqlarni qabul qilmang, bloklang\n• Faqat rasmiy bank raqamlariga qo'ng'iroq qiling\n• CyberSafe-UZ AI yordamchisidan har doim maslahat oling",
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
      };
    }

    if (lower.includes('scam') || lower.includes('tur')) {
      return {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: "O'zbekistonda eng ko'p uchraydigan scam turlari:\n\n1. Soxta bank xodimi — Bankdan qo'ng'iroq qilib, karta ma'lumotlarini so'rashadi\n2. Phishing SMS — Soxta havolalar orqali ma'lumot o'g'irlash\n3. Sovg'a firibgarligi — Yutib olgansiz deb aldashadi\n4. Kredit taklifi — Soxta kredit takliflari\n5. Noma'lum raqamlar — Qo'ng'iroq qilib, orqaga qo'ng'iroq qilishingizni kutishadi\n\nBarcha bu turlardan CyberSafe-UZ sizni himoya qiladi.",
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
        riskBadge: { label: "Ma'lumot", color: '#1FD6FF' },
      };
    }

    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: "Men sizning savolingizni tushundim. Sizga yordam berish uchun quyidagilarni qila olaman:\n\n• Har qanday raqamni tekshirish va xavf darajasini aniqlash\n• Scam turlari haqida ma'lumot berish\n• Himoyalanish bo'yicha maslahatlar berish\n• Oxirgi tahdidlar haqida xabar berish\n\nQo'shimcha savol yoki tekshirmoqchi bo'lgan raqam bo'lsa, menga yozing.",
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setMessages(prev => [...prev, generateAIResponse(inputValue)]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); }
  };

  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        height: 'calc(100vh - 320px)',
        minHeight: '400px',
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.1)',
      }}
    >
      {/* Chat Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ borderColor: 'rgba(31, 214, 255, 0.08)' }}>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(31, 214, 255, 0.1)', border: '1px solid rgba(31, 214, 255, 0.25)' }}>
          <span className="text-sm">🤖</span>
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: '#EAF6FF' }}>CyberSafe AI</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
            <span className="text-xs" style={{ color: '#00FF9D' }}>Faol</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex items-start gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-sm"
              style={{
                background: message.role === 'assistant' ? 'rgba(31, 214, 255, 0.1)' : 'rgba(0, 255, 157, 0.1)',
                border: `1px solid ${message.role === 'assistant' ? 'rgba(31, 214, 255, 0.25)' : 'rgba(0, 255, 157, 0.25)'}`,
              }}
            >
              {message.role === 'assistant' ? '🤖' : '👤'}
            </div>

            {/* Bubble */}
            <div className={`max-w-xs sm:max-w-md space-y-1.5 ${message.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
              {message.riskBadge && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full self-start" style={{ background: `${message.riskBadge.color}15`, color: message.riskBadge.color, border: `1px solid ${message.riskBadge.color}30` }}>
                  {message.riskBadge.label}
                </span>
              )}
              <div
                className="px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line"
                style={{
                  background: message.role === 'assistant' ? 'rgba(31, 214, 255, 0.06)' : 'rgba(0, 255, 157, 0.08)',
                  border: `1px solid ${message.role === 'assistant' ? 'rgba(31, 214, 255, 0.12)' : 'rgba(0, 255, 157, 0.15)'}`,
                  color: '#EAF6FF',
                  borderRadius: message.role === 'user' ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
                }}
              >
                {message.content}
              </div>
              <span className="text-xs px-1" style={{ color: '#6E8399' }}>{message.timestamp}</span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm" style={{ background: 'rgba(31, 214, 255, 0.1)', border: '1px solid rgba(31, 214, 255, 0.25)' }}>🤖</div>
            <div className="px-4 py-3 rounded-2xl" style={{ background: 'rgba(31, 214, 255, 0.06)', border: '1px solid rgba(31, 214, 255, 0.12)', borderRadius: '4px 16px 16px 16px' }}>
              <div className="flex items-center gap-1.5">
                {[0, 0.2, 0.4].map((delay, i) => (
                  <span key={i} className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#1FD6FF', animationDelay: `${delay}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t p-4" style={{ borderColor: 'rgba(31, 214, 255, 0.08)' }}>
        <div className="flex items-end gap-3">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Raqamni tekshiring yoki savol bering..."
            rows={1}
            className="flex-1 px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
            style={{
              background: 'rgba(31, 214, 255, 0.04)',
              border: '1px solid rgba(31, 214, 255, 0.12)',
              color: '#EAF6FF',
              minHeight: '48px',
              maxHeight: '120px',
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.4)'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.12)'; }}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 neon-glow flex-shrink-0"
            style={{
              background: !inputValue.trim() || isTyping ? 'rgba(31, 214, 255, 0.2)' : 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)',
              cursor: !inputValue.trim() || isTyping ? 'not-allowed' : 'pointer',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#030712" strokeWidth="2.5">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
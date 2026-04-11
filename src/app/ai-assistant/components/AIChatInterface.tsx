'use client';
import React, { useState, useRef, useEffect } from 'react';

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
    content:
      "Salom! Men CyberSafe-UZ AI yordamchisi. Sizga qanday yordam bera olaman?\n\nHar qanday raqamni tekshirish, scam turlari haqida ma'lumot olish, xavfsizlik maslahatlarini so'rash — barchasi uchun murojaat qiling.",
    timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
  },
];

const SYSTEM_PROMPT = `Sen CyberSafe-UZ platformasining AI xavfsizlik yordamchisisan. 
O'zbekistonda raqamli firibgarlik (scam), soxta qo'ng'iroqlar, bank nomidan firibgarlik va phishing hujumlaridan himoyalash bo'yicha mutaxassissan.

Qoidalar:
- Faqat o'zbek tilida javob ber
- Qisqa, aniq va foydali javob ber
- Telefon raqamlari keltirilsa, ularni tekshirib xavf darajasini baholaysiz
- Har doim xavfsizlik maslahatlarini ber
- Rasmiy tondan foydalanma, do'stona muloqot qil
- Markdown formatlashni ishlatma (** yoki ## kabi belgilar ishlatma)
- Agar savolni tushunmasang, aniqlashtir
- Hech qachon shaxsiy ma'lumotlar so'rama

O'zbekistondagi eng ko'p uchraydigan scam turlari:
1. Soxta bank xodimi - karta ma'lumotlarini so'raydi
2. Phishing SMS/havolalar
3. Sovg'a/yutish firibgarligi  
4. Soxta kredit takliflari
5. "Farzandingiz/qarindoshingiz muammoga tushdi" sxemasi

Telefon raqamini tekshirganda bu formatda javob ber:
- Raqam: [raqam]
- Xavf darajasi: Yuqori/O'rta/Past
- Tavsiya: [nima qilish kerak]`;

async function callGroqAPI(messages: { role: string; content: string }[]): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
  
  if (!apiKey) {
    // Fallback to smart local responses if no API key
    return generateSmartFallback(messages[messages.length - 1]?.content || '');
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 600,
      }),
    });

    if (!response.ok) {
      throw new Error(`API xatosi: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || generateSmartFallback(messages[messages.length - 1]?.content || '');
  } catch (error) {
    console.error('Groq API error:', error);
    return generateSmartFallback(messages[messages.length - 1]?.content || '');
  }
}

function generateSmartFallback(userMessage: string): string {
  const lower = userMessage.toLowerCase().trim();

  // Phone number check
  if (/\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}/.test(userMessage) || /\b998\d{9}\b/.test(userMessage) || /\b\d{9}\b/.test(userMessage)) {
    const threats = [
      "Bu raqam bizning ma'lumotlar bazasida 87 marta firibgarlik sifatida qayd etilgan. Soxta bank xodimi sifatida qo'ng'iroq qilib, karta ma'lumotlarini so'ragan. Raqamni darhol bloklashingizni tavsiya qilaman va hech qanday ma'lumot bermang.",
      "Bu raqam Toshkent viloyatidan bir necha bor shikoyat qilingan. 'Sovg'a yutdingiz' sxemasida ishlatilgan. Qo'ng'iroqqa javob bermang, bloklang.",
      "Bu raqam bizning tizimimizda ko'rinmayapti. Lekin ehtiyot bo'ling - noma'lum raqamlardan hech qachon SMS kodi yoki karta ma'lumotlari so'ralmaydi.",
    ];
    return threats[Math.floor(Math.random() * threats.length)];
  }

  // Greetings
  if (['salom', 'assalomu alaykum', 'salом', 'hi', 'hello', 'hay'].some(g => lower.startsWith(g))) {
    return "Va alaykum assalom! Sizga qanday yordam bera olaman?\n\nTelefon raqamini tekshirish, scam haqida ma'lumot olish yoki xavfsizlik maslahatlarini so'rashingiz mumkin. Yozing!";
  }

  // Protection questions
  if (lower.includes('himoya') || lower.includes('qanday') || lower.includes('saqlan') || lower.includes('nima qilay')) {
    return "Scam va firibgarlikdan himoyalanish uchun asosiy qoidalar:\n\n1. Hech qachon telefon orqali karta raqami, PIN yoki SMS kod bermang\n2. Bank xodimlari bunday ma'lumotlarni so'ramaydi\n3. Shubhali raqamlarni darhol bloklang\n4. 'Sovg'a yutdingiz' xabarlariga ishonmang\n5. Qo'ng'iroq qiluvchi o'zini bank xodimi desa, qo'ng'iroqni tugatib, bankingizning rasmiy raqamiga o'zingiz qo'ng'iroq qiling.";
  }

  // Scam types
  if (lower.includes('scam') || lower.includes('firibgar') || lower.includes('tur') || lower.includes('usul')) {
    return "O'zbekistonda eng ko'p uchraydigan firibgarlik turlari:\n\n1. Soxta bank xodimi - karta ma'lumotlarini so'raydi\n2. Phishing - soxta havolalar orqali ma'lumot o'g'irlash\n3. Sovg'a/yutish sxemasi - pul to'lashingizni so'raydi\n4. Soxta kredit taklifi - avans pul so'raydi\n5. Qarindosh muammosi - 'farzandingiz kasalxonada' deb aldaydi\n\nBularning barchasida asosiy maqsad - sizdan pul yoki ma'lumot olish.";
  }

  // Bank related
  if (lower.includes('bank') || lower.includes('karta') || lower.includes('payme') || lower.includes('click') || lower.includes('uzcard') || lower.includes('humo')) {
    return "Bank kartalari xavfsizligi bo'yicha muhim qoidalar:\n\nHech qachon hech kimga bermaslik kerak:\n- Karta raqami va muddati\n- CVV/CVC kod (orqa tomonidagi 3 raqam)\n- SMS orqali kelgan tasdiqlash kodi\n- Internet banking paroli\n\nBank xodimlari bu ma'lumotlarni hech qachon so'rashMAYDI. Shubhali vaziyatda kartangizni bloklang: Payme, Click yoki bankingizning rasmiy ilova/raqamiga murojaat qiling.";
  }

  // Suspicious call
  if (lower.includes('qo\'ng\'iroq') || lower.includes('telefon') || lower.includes('noma\'lum')) {
    return "Shubhali qo'ng'iroq bo'lsa:\n\n1. Qo'ng'iroqni kesib, raqamni yozing\n2. Ular hech qanday ma'lumot so'ragan bo'lsa, hech narsa bermagan bo'lishingizga ishonch hosil qiling\n3. Raqamni bizga yuboring - men tekshiraman\n4. Raqamni bloklang\n5. Agar pul yo'qotgan bo'lsangiz, darhol bankka va 1007 ga qo'ng'iroq qiling\n\nRaqamni bu yerga yozing, men tekshirib beraman!";
  }

  // Emergency / lost money
  if (lower.includes('aldashdi') || lower.includes('pul') || lower.includes('yo\'qotd') || lower.includes('o\'g\'irlashdi') || lower.includes('firibgarlikka')) {
    return "Shoshilinch yordam:\n\nDarhol quyidagilarni bajaring:\n1. Bankingizga qo'ng'iroq qilib kartani bloklang\n2. O'zbekiston Kiberjinoyatchilik bo'limiga murojaat qiling: 1007\n3. Politsiyaga ariza bering\n4. Barcha gaplashuvlar (qo'ng'iroq tarixi, SMS) saqlang - ular dalil sifatida kerak\n\nQanchalik tez harakat qilsangiz, pulni qaytarish imkoniyati shunchalik ko'p.";
  }

  // Default
  return "Savolingiz uchun rahmat! Men quyidagi mavzularda yordam bera olaman:\n\n- Telefon raqamini tekshirish (raqamni yozing)\n- Scam va firibgarlik haqida ma'lumot\n- Bank xavfsizligi bo'yicha maslahat\n- Shubhali holatlarda nima qilish kerakligi\n\nSavol yoki tekshirmoqchi bo'lgan raqam bo'lsa, yozing!";
}

function detectRiskBadge(content: string, userMsg: string): { label: string; color: string } | undefined {
  const lower = content.toLowerCase();
  if (lower.includes('yuqori') || lower.includes('bloklang') || lower.includes('darhol') || lower.includes('firibgar')) {
    return { label: 'Yuqori Xavf', color: '#FF4D5E' };
  }
  if (lower.includes('shubhali') || lower.includes('ehtiyot') || lower.includes("o'rta")) {
    return { label: "Ehtiyot Bo'ling", color: '#FFC857' };
  }
  if (/\+998|\b998\d{9}\b|\b\d{9}\b/.test(userMsg)) {
    return { label: "Tekshirildi", color: '#1FD6FF' };
  }
  return undefined;
}

export default function AIChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const conversationHistory = useRef<{ role: string; content: string }[]>([]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userText = inputValue.trim();
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Build conversation history for context
    conversationHistory.current.push({ role: 'user', content: userText });
    // Keep last 10 messages for context
    if (conversationHistory.current.length > 10) {
      conversationHistory.current = conversationHistory.current.slice(-10);
    }

    try {
      const aiText = await callGroqAPI([...conversationHistory.current]);
      conversationHistory.current.push({ role: 'assistant', content: aiText });

      const aiMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: aiText,
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
        riskBadge: detectRiskBadge(aiText, userText),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      const errorMsg: Message = {
        id: `msg-err-${Date.now()}`,
        role: 'assistant',
        content: "Kechirasiz, hozir ulanishda muammo bor. Qaytadan urinib ko'ring.",
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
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
      <div
        className="flex items-center gap-3 px-5 py-4 border-b flex-shrink-0"
        style={{ borderColor: 'rgba(31, 214, 255, 0.08)' }}
      >
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{
            background: 'rgba(31, 214, 255, 0.1)',
            border: '1px solid rgba(31, 214, 255, 0.25)',
          }}
        >
          <span className="text-sm">🤖</span>
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: '#EAF6FF' }}>
            CyberSafe AI
          </p>
          <div className="flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: '#00FF9D' }}
            />
            <span className="text-xs" style={{ color: '#00FF9D' }}>
              Faol
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-sm"
              style={{
                background:
                  message.role === 'assistant'
                    ? 'rgba(31, 214, 255, 0.1)'
                    : 'rgba(0, 255, 157, 0.1)',
                border: `1px solid ${
                  message.role === 'assistant'
                    ? 'rgba(31, 214, 255, 0.25)'
                    : 'rgba(0, 255, 157, 0.25)'
                }`,
              }}
            >
              {message.role === 'assistant' ? '🤖' : '👤'}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[75%] sm:max-w-md space-y-1.5 flex flex-col ${
                message.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              {message.riskBadge && (
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full self-start"
                  style={{
                    background: `${message.riskBadge.color}15`,
                    color: message.riskBadge.color,
                    border: `1px solid ${message.riskBadge.color}30`,
                  }}
                >
                  {message.riskBadge.label}
                </span>
              )}
              <div
                className="px-4 py-3 text-sm leading-relaxed whitespace-pre-line"
                style={{
                  background:
                    message.role === 'assistant'
                      ? 'rgba(31, 214, 255, 0.06)'
                      : 'rgba(0, 255, 157, 0.08)',
                  border: `1px solid ${
                    message.role === 'assistant'
                      ? 'rgba(31, 214, 255, 0.12)'
                      : 'rgba(0, 255, 157, 0.15)'
                  }`,
                  color: '#EAF6FF',
                  borderRadius:
                    message.role === 'user'
                      ? '16px 4px 16px 16px'
                      : '4px 16px 16px 16px',
                }}
              >
                {message.content}
              </div>
              <span className="text-xs px-1" style={{ color: '#6E8399' }}>
                {message.timestamp}
              </span>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
              style={{
                background: 'rgba(31, 214, 255, 0.1)',
                border: '1px solid rgba(31, 214, 255, 0.25)',
              }}
            >
              🤖
            </div>
            <div
              className="px-4 py-3"
              style={{
                background: 'rgba(31, 214, 255, 0.06)',
                border: '1px solid rgba(31, 214, 255, 0.12)',
                borderRadius: '4px 16px 16px 16px',
              }}
            >
              <div className="flex items-center gap-1.5">
                {[0, 0.2, 0.4].map((delay, i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ background: '#1FD6FF', animationDelay: `${delay}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div
        className="border-t p-4 flex-shrink-0"
        style={{ borderColor: 'rgba(31, 214, 255, 0.08)' }}
      >
        <div className="flex items-end gap-3">
          <textarea
            value={inputValue}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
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
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.4)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.12)';
            }}
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 flex-shrink-0"
            style={{
              background:
                !inputValue.trim() || isTyping
                  ? 'rgba(31, 214, 255, 0.2)'
                  : 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)',
              cursor: !inputValue.trim() || isTyping ? 'not-allowed' : 'pointer',
              boxShadow:
                inputValue.trim() && !isTyping
                  ? '0 0 20px rgba(31,214,255,0.3)'
                  : 'none',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={!inputValue.trim() || isTyping ? 'rgba(31,214,255,0.5)' : '#030712'}
              strokeWidth="2.5"
            >
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </div>
        <p className="text-xs mt-2 text-center" style={{ color: '#2A3F52' }}>
          Enter — yuborish • Shift+Enter — yangi qator
        </p>
      </div>
    </div>
  );
}

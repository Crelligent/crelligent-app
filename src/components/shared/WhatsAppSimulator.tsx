'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Phone, Video, MoreVertical, Check, CheckCheck } from 'lucide-react';
import Image from 'next/image';

export interface ParsedLedgerItem {
  id: string;
  intent: string;
  item: string;
  amount: number;
  counterparty: string;
  payment_method: string;
  raw: string;
}

type Message = {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
};

const SAMPLE_PROMPTS = [
  'I sell 4 bags rice 320k transfer',
  'Mama Nkechi carry 3 cartons Indomie 24k credit',
  'Bought diesel for generator 18k cash',
  'Mama Nkechi paid back 15k transfer',
];

export function WhatsAppSimulator({
  onParsed,
}: {
  onParsed?: (entry: ParsedLedgerItem) => void;
}) {
  // Static initial timestamp prevents React SSR/client hydration mismatch (#418)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      role: 'bot',
      content:
        'Hello! I am your ESRE Vitals Bot. Tell me what you sold, spent, or who took goods on credit — in English or Pidgin — and watch the live ledger update.',
      timestamp: 'Now',
      status: 'read',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmed,
      timestamp: nowLabel,
      status: 'sent',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    setSendError(null);

    try {
      const response = await fetch('/api/bot/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, userId: 'demo_user_123' }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const replyText = data.reply || 'Updated your ledger!';

      setIsTyping(false);
      setMessages((prev) => [
        ...prev.map((m) => (m.id === userMessage.id ? { ...m, status: 'read' as const } : m)),
        {
          id: (Date.now() + 1).toString(),
          role: 'bot',
          content: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'read',
        },
      ]);

      if (onParsed && data.extractedData) {
        const ext = data.extractedData;
        const parsedAmount = Number(String(ext.revenue_or_cost || '0').replace(/[^0-9.]/g, '')) || 0;
        onParsed({
          id: `${Date.now()}`,
          intent: ext.intent || 'unknown',
          item: ext.item || 'general_goods',
          amount: parsedAmount,
          counterparty: ext.counterparty || '',
          payment_method: ext.payment_method || 'unknown',
          raw: trimmed,
        });
      }
    } catch (error) {
      console.error(error);
      setIsTyping(false);
      setSendError('Could not reach the Vitals Bot right now. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-3 font-sans">
      <div className="w-full h-[520px] flex flex-col bg-[#efeae2] border border-white/15 rounded-2xl overflow-hidden shadow-2xl relative">
        {/* WhatsApp Header */}
        <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between z-10 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 overflow-hidden border border-emerald-300/60">
              <Image src="/logo.png" alt="Crelligent" width={22} height={22} className="w-5 h-5 object-contain" />
            </div>
            <div>
              <h3 className="font-semibold text-[14px] leading-tight">ESRE Vitals Bot</h3>
              <p className="text-[11px] text-emerald-100/90">Online · Crelligent Core</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 text-white/90">
            <Video className="w-4 h-4" />
            <Phone className="w-4 h-4" />
            <MoreVertical className="w-4 h-4" />
          </div>
        </div>

        {/* Chat Area (native CSS dot pattern, no external image hotlink) */}
        <div
          className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 relative"
          style={{
            backgroundColor: '#e5ddd5',
            backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
          role="log"
          aria-live="polite"
        >
          <div className="text-center z-10 my-1">
            <span className="text-[11px] bg-white/80 text-zinc-600 px-2.5 py-0.5 rounded-md shadow-xs uppercase tracking-wider font-medium">
              Today
            </span>
          </div>

          {messages.map((msg) => (
            <div key={msg.id} className={`flex w-full z-10 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-xl px-3.5 py-2 text-[13.5px] leading-relaxed shadow-xs ${
                  msg.role === 'user'
                    ? 'bg-[#d9fdd3] text-[#111b21] rounded-tr-none'
                    : 'bg-white text-[#111b21] rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
                <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-zinc-500">
                  <span>{msg.timestamp}</span>
                  {msg.role === 'user' &&
                    (msg.status === 'read' ? (
                      <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
                    ) : (
                      <Check className="w-3.5 h-3.5" />
                    ))}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex w-full z-10 justify-start">
              <div className="bg-white rounded-xl rounded-tl-none px-4 py-3 shadow-xs flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          {sendError && (
            <div className="self-center z-10 bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-1.5 rounded-lg">
              {sendError}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="bg-[#f0f2f5] p-2.5 flex gap-2 z-10 border-t border-black/5"
        >
          <input
            type="text"
            className="flex-1 bg-white rounded-full px-4 py-2 outline-none text-[#111b21] placeholder:text-zinc-500 text-sm border border-black/10 focus:border-[#075E54]"
            placeholder='Try: "Sold 5 bags rice 40k"'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={isTyping || !input.trim()}
            aria-label="Send message"
            className="w-9 h-9 rounded-full bg-[#075E54] disabled:opacity-40 flex items-center justify-center text-white shrink-0 hover:bg-[#064e46] transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* 1-Click Sample Prompts */}
      <div className="flex flex-wrap gap-1.5">
        {SAMPLE_PROMPTS.map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => sendMessage(sample)}
            disabled={isTyping}
            className="text-[11px] text-left px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 transition-colors cursor-pointer disabled:opacity-40"
          >
            “{sample}”
          </button>
        ))}
      </div>
    </div>
  );
}

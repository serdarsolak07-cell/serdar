import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, ChevronDown, ChevronUp, MessageSquare, ExternalLink, HelpCircle, User, Cpu } from 'lucide-react';
import { ChatMessage, StockSignal, AIEngine } from '../types';

interface StockAIChatProps {
  activeTicker?: string;
  onSelectTicker?: (ticker: string) => void;
  aiEngine: AIEngine;
  deepseekApiKey: string;
}

export const StockAIChat: React.FC<StockAIChatProps> = ({
  activeTicker = 'THYAO',
  onSelectTicker,
  aiEngine,
  deepseekApiKey
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'ai',
      text: `Merhaba! Ben Borsa AI Yapay Zeka Asistanınızım (DeepSeek V4 & Gemini 3.6 Motorlu). Borsa İstanbul (BIST), Kripto, ABD piyasaları, bilançolar, hisse analizleri veya AL/BEKLE/SAT stratejileri ile ilgili aklınıza takılan her şeyi sorabilirsiniz.`,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      suggestedQuestions: [
        `${activeTicker} için kısa vadeli stop-loss ve hedef fiyat seviyeleri ne olmalı?`,
        `BIST 100 endeksi direnç seviyesini aşarsa hangi sektörler alım fırsatı verir?`,
        `Ereğli (EREGL) ve Sasa (SASA) hisselerini temel analizle karşılaştırabilir misin?`,
        `Yatırım portföyünde risk yönetimi ve kademeli alım stratejisi nasıl uygulanır?`
      ]
    }
  ]);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (queryToSend?: string) => {
    const query = queryToSend || inputQuery;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryToSend) setInputQuery('');
    setLoading(true);

    try {
      const res = await fetch('/api/stock-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: query,
          tickerContext: activeTicker,
          aiEngine,
          deepseekApiKey
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Chat yanıtı alınamadı.');

      setMessages((prev) => [...prev, data]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: `Açıklama üretilirken bir hata oluştu: ${err.message}`,
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-0 right-0 left-0 z-30 pointer-events-none p-4 max-w-7xl mx-auto">
      <div className="pointer-events-auto bg-slate-900/95 border-2 border-slate-700/80 rounded-t-2xl shadow-2xl backdrop-blur-xl transition-all duration-300">
        {/* Chat Bar Header */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="px-5 py-3.5 flex items-center justify-between cursor-pointer border-b border-slate-800 bg-slate-950/90 rounded-t-2xl hover:bg-slate-800/60 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">Yapay Zeka Borsa Soru-Cevap & Danışman Asistanı</h3>
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full font-bold">
                  {aiEngine === 'deepseek' ? 'DeepSeek V4' : aiEngine === 'gemini' ? 'Gemini 3.6' : 'Otomatik Mod'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Aktif İnceleme: <strong className="text-indigo-300">{activeTicker}</strong> • Borsa, hisse senedi veya finansla ilgili sorunuzu sorun
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            {isOpen ? <ChevronDown className="w-5 h-5 text-indigo-400" /> : <ChevronUp className="w-5 h-5 text-indigo-400" />}
          </div>
        </div>

        {/* Chat Content Body */}
        {isOpen && (
          <div className="p-4 space-y-4 max-h-[380px] overflow-y-auto no-scrollbar">
            {/* Messages List */}
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1">
                      AI
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white font-medium rounded-tr-none'
                        : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {/* Signal Badge if present */}
                    {msg.signalContext && (
                      <div className="mb-2">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-black tracking-wider ${
                            msg.signalContext === 'AL'
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : msg.signalContext === 'SAT'
                              ? 'bg-rose-950 text-rose-400 border border-rose-800'
                              : 'bg-amber-950 text-amber-400 border border-amber-800'
                          }`}
                        >
                          SİNYAL YÖNLENDİRMESİ: {msg.signalContext}
                        </span>
                      </div>
                    )}

                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Grounding links */}
                    {msg.groundingSources && msg.groundingSources.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                        <span className="text-[10px] text-slate-400 block w-full font-semibold">Doğrulama Kaynakları:</span>
                        {msg.groundingSources.map((src, i) => (
                          <a
                            key={i}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] bg-slate-900 hover:bg-slate-800 text-indigo-300 px-2 py-0.5 rounded flex items-center gap-1 border border-slate-800"
                          >
                            <span>{src.title}</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                          </a>
                        ))}
                      </div>
                    )}

                    {/* Suggested continuation questions */}
                    {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                      <div className="mt-3 pt-2 border-t border-slate-800/80">
                        <span className="text-[10px] text-slate-400 font-semibold block mb-1.5">Sorabileceğiniz Takip Soruları:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.suggestedQuestions.map((q, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleSendMessage(q)}
                              className="text-[11px] bg-slate-900 hover:bg-slate-800 text-indigo-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-800 transition-colors text-left"
                            >
                              💬 {q}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-1 pt-1 border-t border-slate-800/40 text-[9px]">
                      <span className="text-emerald-400 font-mono">
                        {msg.engineUsed || 'DeepSeek V4 & Gemini 3.6'}
                      </span>
                      <span className="opacity-60 font-mono">{msg.timestamp}</span>
                    </div>
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 text-xs shrink-0 mt-1">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-indigo-300 bg-slate-950 p-3 rounded-xl border border-slate-800 w-fit">
                  <div className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                  DeepSeek / Gemini Yapay Zeka Borsa Asistanı yanıtlıyor...
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2 pt-2 border-t border-slate-800"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Borsa, hisse senetleri veya AL/BEKLE/SAT stratejileri hakkında soru sorun..."
                className="flex-1 bg-slate-950 text-slate-100 placeholder-slate-500 rounded-xl px-4 py-2.5 text-xs border border-slate-800 focus:border-indigo-500 outline-none"
              />
              <button
                type="submit"
                disabled={loading || !inputQuery.trim()}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs disabled:opacity-50 transition-all flex items-center gap-1.5 shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                Sor
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

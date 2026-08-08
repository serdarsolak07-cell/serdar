import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Cpu, Sparkles, ShieldCheck, Zap, Key, Settings, Check } from 'lucide-react';
import { AIEngine } from '../types';

interface HeaderProps {
  activeTab: 'analyzer' | 'watchlist';
  setActiveTab: (tab: 'analyzer' | 'watchlist') => void;
  onSelectTicker: (ticker: string) => void;
  aiEngine: AIEngine;
  setAiEngine: (engine: AIEngine) => void;
  deepseekApiKey: string;
  setDeepseekApiKey: (key: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onSelectTicker,
  aiEngine,
  setAiEngine,
  deepseekApiKey,
  setDeepseekApiKey
}) => {
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState(deepseekApiKey);

  const tickerStrip = [
    { ticker: 'BIST 100', price: '10,240.50', change: '+1.45%', isUp: true },
    { ticker: 'THYAO', price: '312.50 TL', change: '+2.80%', isUp: true, signal: 'AL' },
    { ticker: 'GARAN', price: '118.20 TL', change: '+0.60%', isUp: true, signal: 'AL' },
    { ticker: 'EREGL', price: '48.90 TL', change: '-0.85%', isUp: false, signal: 'BEKLE' },
    { ticker: 'SASA', price: '38.40 TL', change: '+3.10%', isUp: true, signal: 'AL' },
    { ticker: 'TUPRS', price: '168.00 TL', change: '-1.20%', isUp: false, signal: 'BEKLE' },
    { ticker: 'BTC/USDT', price: '$96,450', change: '+4.20%', isUp: true, signal: 'AL' },
    { ticker: 'ETH/USDT', price: '$2,820', change: '+1.90%', isUp: true, signal: 'AL' },
    { ticker: 'ONS ALTIN', price: '$2,890', change: '+0.45%', isUp: true, signal: 'BEKLE' },
  ];

  const handleSaveKey = () => {
    setDeepseekApiKey(tempKey);
    if (tempKey) setAiEngine('deepseek');
    setShowKeyModal(false);
  };

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
      {/* Ticker Tape */}
      <div className="bg-slate-950 border-b border-slate-800/80 text-[11px] font-mono py-1.5 overflow-x-auto whitespace-nowrap no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6">
          <span className="text-slate-400 font-sans font-semibold text-[10px] uppercase tracking-wider flex items-center gap-1 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Canlı Piyasa Sinyalleri:
          </span>
          {tickerStrip.map((item, idx) => (
            <button
              key={idx}
              onClick={() => item.ticker.includes('/') || item.ticker.includes(' ') ? null : onSelectTicker(item.ticker)}
              className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <span className="font-bold text-slate-200">{item.ticker}</span>
              <span className="text-slate-400">{item.price}</span>
              <span className={`font-semibold flex items-center gap-0.5 ${item.isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                {item.isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {item.change}
              </span>
              {item.signal && (
                <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
                  item.signal === 'AL' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                  item.signal === 'SAT' ? 'bg-rose-950 text-rose-400 border border-rose-800' :
                  'bg-amber-950 text-amber-400 border border-amber-800'
                }`}>
                  {item.signal}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Logo & Platform Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-indigo-600 to-blue-500 p-0.5 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-lg text-white tracking-tight">BORSA AI</h1>
                <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full tracking-wider">
                  DEEPSEEK V4 & GEMINI 3.6
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Yapay Zeka Destekli Borsa Analizi, AL / BEKLE / SAT Sinyalleri & Asistan
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('analyzer')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'analyzer'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              Hisse AI Analiz & Sinyal
            </button>

            <button
              onClick={() => setActiveTab('watchlist')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'watchlist'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Popüler Hisseler & Takip Listesi
            </button>
          </div>

          {/* AI Engine Selector & Key Settings */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <span className="text-slate-400 px-2 font-medium hidden lg:inline text-[11px]">Motor:</span>
              <button
                onClick={() => setAiEngine('deepseek')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  aiEngine === 'deepseek'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="DeepSeek V4 Flash Motoru"
              >
                DeepSeek V4
              </button>

              <button
                onClick={() => setAiEngine('gemini')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  aiEngine === 'gemini'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Gemini 3.6 Flash Motoru"
              >
                Gemini 3.6
              </button>

              <button
                onClick={() => setAiEngine('auto')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  aiEngine === 'auto'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Otomatik Seçim / Fransa Uyumluluk Modu"
              >
                Otomatik
              </button>
            </div>

            {/* DeepSeek Key Config Modal Button */}
            <button
              onClick={() => setShowKeyModal(true)}
              className={`p-2 rounded-xl border text-xs transition-all flex items-center gap-1.5 ${
                deepseekApiKey
                  ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title="DeepSeek API Anahtarı Ayarları"
            >
              <Key className="w-3.5 h-3.5" />
              <span className="hidden xl:inline font-semibold">DeepSeek Key</span>
            </button>
          </div>
        </div>
      </div>

      {/* DeepSeek Key Settings Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Key className="w-4 h-4 text-emerald-400" />
                DeepSeek V4 API Anahtarı Ayarı
              </div>
              <button
                onClick={() => setShowKeyModal(false)}
                className="text-slate-400 hover:text-white text-xs font-mono px-2 py-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Fransa veya Avrupa bölgesinde Gemini API erişim kısıtlaması yaşıyorsanız, kendi <strong>DeepSeek API Key</strong> (sk-...) değerinizi buraya ekleyerek analizleri kesintisiz gerçekleştirebilirsiniz.
            </p>

            <div>
              <label className="text-xs text-slate-400 block mb-1 font-semibold">DeepSeek API Key:</label>
              <input
                type="password"
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                placeholder="sk-..."
                className="w-full bg-slate-950 text-white font-mono text-xs rounded-xl p-3 border border-slate-800 focus:border-emerald-500 outline-none"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Anahtarınız güvenli bir şekilde yalnızca bu tarayıcı oturumunda saklanır.
              </span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl border border-slate-800"
              >
                İptal
              </button>
              <button
                onClick={handleSaveKey}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-lg shadow-emerald-600/20"
              >
                <Check className="w-3.5 h-3.5" />
                Kaydet ve Uygula
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

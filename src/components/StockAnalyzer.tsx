import React, { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  Clock,
  ExternalLink,
  Target,
  ShieldAlert,
  BarChart2,
  PieChart,
  Layers,
  Zap,
  Cpu
} from 'lucide-react';
import { StockAnalysisResponse, MarketCategory, TimeFrame, AIEngine } from '../types';

interface StockAnalyzerProps {
  initialTicker?: string;
  aiEngine: AIEngine;
  deepseekApiKey: string;
}

export const StockAnalyzer: React.FC<StockAnalyzerProps> = ({
  initialTicker,
  aiEngine,
  deepseekApiKey
}) => {
  const [ticker, setTicker] = useState(initialTicker || 'THYAO');
  const [marketCategory, setMarketCategory] = useState<MarketCategory>('BIST');
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('Kısa Vadeli (1-7 Gün)');
  const [currentPrice, setCurrentPrice] = useState('');
  const [userQuery, setUserQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StockAnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const quickTickers = [
    { ticker: 'THYAO', name: 'Türk Hava Yolları', market: 'BIST' as MarketCategory },
    { ticker: 'GARAN', name: 'Garanti BBVA', market: 'BIST' as MarketCategory },
    { ticker: 'EREGL', name: 'Ereğli Demir Çelik', market: 'BIST' as MarketCategory },
    { ticker: 'SASA', name: 'Sasa Polyester', market: 'BIST' as MarketCategory },
    { ticker: 'TUPRS', name: 'Tüpraş', market: 'BIST' as MarketCategory },
    { ticker: 'BTC', name: 'Bitcoin', market: 'KRIPTO' as MarketCategory },
    { ticker: 'ETH', name: 'Ethereum', market: 'KRIPTO' as MarketCategory },
    { ticker: 'NVDA', name: 'Nvidia Corp', market: 'ABD' as MarketCategory },
  ];

  useEffect(() => {
    if (initialTicker) {
      setTicker(initialTicker);
      handleAnalyze(initialTicker);
    } else {
      handleAnalyze('THYAO');
    }
  }, [initialTicker]);

  const handleAnalyze = async (tickerToAnalyze?: string) => {
    const activeTicker = tickerToAnalyze || ticker;
    if (!activeTicker.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/stock-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticker: activeTicker,
          marketCategory,
          timeFrame,
          currentPrice,
          userQuery,
          aiEngine,
          deepseekApiKey
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Analiz gerçekleştirilirken sunucu hatası oluştu.');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Analiz sırasında bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const selectQuickTicker = (item: typeof quickTickers[0]) => {
    setTicker(item.ticker);
    setMarketCategory(item.market);
    handleAnalyze(item.ticker);
  };

  return (
    <div className="space-y-6">
      {/* Search & Control Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Yapay Zeka Borsa Analiz & AL / BEKLE / SAT Sinyal Motoru</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              {aiEngine === 'deepseek' ? 'DeepSeek V4 Flash' : aiEngine === 'gemini' ? 'Gemini 3.6 Flash' : 'Otomatik (DeepSeek + Gemini)'}
            </span>
          </div>
        </div>

        {/* Quick Ticker Chips */}
        <div className="mb-4">
          <label className="text-xs text-slate-400 mb-2 block font-medium">Popüler Hisseler & Kripto Varlıklar:</label>
          <div className="flex flex-wrap gap-2">
            {quickTickers.map((item, idx) => (
              <button
                key={idx}
                onClick={() => selectQuickTicker(item)}
                className={`text-xs px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1.5 ${
                  ticker.toUpperCase() === item.ticker
                    ? 'bg-indigo-600 border-indigo-500 text-white font-bold'
                    : 'bg-slate-950/80 hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                <span className="font-mono font-bold">{item.ticker}</span>
                <span className="text-[11px] opacity-75 hidden sm:inline">({item.name})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {/* Ticker Input */}
          <div className="md:col-span-2">
            <label className="text-xs text-slate-400 block mb-1 font-semibold">Hisse / Kripto Sembolü (Ticker):</label>
            <div className="relative">
              <input
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value.toUpperCase())}
                placeholder="Örn: THYAO, GARAN, EREGL, BTC, NVDA..."
                className="w-full bg-slate-950 text-white font-mono font-bold placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm border border-slate-800 focus:border-emerald-500 outline-none uppercase"
              />
              <Search className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
            </div>
          </div>

          {/* Market Category */}
          <div>
            <label className="text-xs text-slate-400 block mb-1 font-semibold">Piyasa Kategorisi:</label>
            <select
              value={marketCategory}
              onChange={(e: any) => setMarketCategory(e.target.value)}
              className="w-full bg-slate-950 text-slate-200 rounded-xl px-3.5 py-2.5 text-xs border border-slate-800 focus:border-emerald-500 outline-none"
            >
              <option value="BIST">BIST (Borsa İstanbul)</option>
              <option value="KRIPTO">Kripto Para</option>
              <option value="ABD">ABD Piyasaları (Nasdaq/NYSE)</option>
              <option value="EMTIA">Emtia & Döviz (Altın/Petrol)</option>
            </select>
          </div>

          {/* Timeframe */}
          <div>
            <label className="text-xs text-slate-400 block mb-1 font-semibold">Yatırım Vadesi:</label>
            <select
              value={timeFrame}
              onChange={(e: any) => setTimeFrame(e.target.value)}
              className="w-full bg-slate-950 text-slate-200 rounded-xl px-3.5 py-2.5 text-xs border border-slate-800 focus:border-emerald-500 outline-none"
            >
              <option value="Kısa Vadeli (1-7 Gün)">Kısa Vadeli (1-7 Gün)</option>
              <option value="Orta Vadeli (1-3 Ay)">Orta Vadeli (1-3 Ay)</option>
              <option value="Uzun Vadeli (6+ Ay)">Uzun Vadeli (6+ Ay)</option>
            </select>
          </div>
        </div>

        {/* Additional Optional Query */}
        <div className="mb-4">
          <label className="text-xs text-slate-400 block mb-1 font-semibold">Özel Soru veya Strateji Notunuz (Opsiyonel):</label>
          <input
            type="text"
            value={userQuery}
            onChange={(e) => setUserQuery(e.target.value)}
            placeholder="Örn: '300 TL maliyetim var, son bilanço ve temettü beklentisine göre satmalı mıyım?'"
            className="w-full bg-slate-950 text-slate-200 placeholder-slate-500 rounded-xl px-3.5 py-2 text-xs border border-slate-800 focus:border-indigo-500 outline-none"
          />
        </div>

        {/* Action Button */}
        <button
          onClick={() => handleAnalyze()}
          disabled={loading || !ticker.trim()}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 via-indigo-600 to-blue-600 hover:from-emerald-500 hover:to-blue-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-emerald-600/20 disabled:opacity-50 transition-all cursor-pointer"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Piyasa Verileri & DeepSeek / Gemini Motoru Analiz Ediyor...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-emerald-300" />
              {ticker.toUpperCase()} İÇİN DEEPSEEK / GEMINI SİNYAL VE ANALİZİ BAŞLAT
            </>
          )}
        </button>
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 bg-rose-950/50 border border-rose-800 rounded-2xl flex items-center gap-3 text-rose-200 text-sm">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Results Section */}
      {result && (
        <div className="space-y-6 animate-fadeIn">
          {/* Signal Header Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
              {/* Left: Ticker & Company Name */}
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-3xl font-black font-mono text-white tracking-wider">{result.ticker}</span>
                  <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700 font-semibold">
                    {result.marketCategory} • {result.timeFrame}
                  </span>
                </div>
                <h3 className="text-base text-slate-300 font-medium">{result.companyName}</h3>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                  <span>Tarih: {new Date(result.timestamp).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
                  {result.engineUsed && (
                    <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-2.5 py-0.5 rounded-md font-bold font-mono">
                      ⚡ {result.engineUsed}
                    </span>
                  )}
                </div>
              </div>

              {/* Center: The Main AI Signal Badge */}
              <div className="flex items-center gap-6 bg-slate-950 px-6 py-4 rounded-2xl border border-slate-800/80 shadow-inner">
                <div>
                  <span className="text-xs text-slate-400 block font-semibold mb-1">YAPAY ZEKA KARARI</span>
                  <div className="flex items-center gap-3">
                    {result.signal === 'AL' && (
                      <span className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500 text-xl font-black tracking-wider shadow-lg shadow-emerald-500/30 animate-pulse">
                        <TrendingUp className="w-6 h-6" /> AL (BUY)
                      </span>
                    )}

                    {result.signal === 'BEKLE' && (
                      <span className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-500/20 text-amber-400 border-2 border-amber-500 text-xl font-black tracking-wider shadow-lg shadow-amber-500/30">
                        <Clock className="w-6 h-6" /> BEKLE / TUT (HOLD)
                      </span>
                    )}

                    {result.signal === 'SAT' && (
                      <span className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-rose-500/20 text-rose-400 border-2 border-rose-500 text-xl font-black tracking-wider shadow-lg shadow-rose-500/30">
                        <TrendingDown className="w-6 h-6" /> SAT (SELL)
                      </span>
                    )}
                  </div>
                </div>

                {/* Confidence Meter */}
                <div className="border-l border-slate-800 pl-6">
                  <span className="text-xs text-slate-400 block font-semibold mb-1">Sinyal Güven Skoru</span>
                  <div className="text-2xl font-black text-white">%{result.confidenceScore}</div>
                  <div className="w-20 bg-slate-800 h-2 rounded-full overflow-hidden mt-1">
                    <div
                      className={`h-full ${
                        result.confidenceScore >= 80 ? 'bg-emerald-500' : result.confidenceScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${result.confidenceScore}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Right: Key Targets */}
              <div className="grid grid-cols-2 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block mb-0.5 font-medium flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-emerald-400" /> Tahmini Hedef Fiyat
                  </span>
                  <span className="text-base font-bold text-emerald-400 font-mono">{result.targetPrice}</span>
                </div>

                <div>
                  <span className="text-slate-400 block mb-0.5 font-medium flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400" /> Stop-Loss (Zarar Durdur)
                  </span>
                  <span className="text-base font-bold text-rose-400 font-mono">{result.stopLossPrice}</span>
                </div>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="mt-6 bg-indigo-950/30 border border-indigo-800/40 rounded-xl p-4">
              <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Karar Özeti & Ana Gerekçe
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed font-medium">{result.executiveSummary}</p>
            </div>
          </div>

          {/* Detailed Analysis Grid: Technical, Fundamental & Action Plan */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Technical Analysis Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-emerald-400" /> Teknik Analiz Göstergeleri
              </h3>

              <div className="space-y-3 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">Mevcut Trend:</span>
                  <span className="text-slate-100 font-medium">{result.technicalAnalysis?.trend}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">RSI Göstergesi:</span>
                  <span className="text-slate-100 font-medium">{result.technicalAnalysis?.rsiStatus}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">MACD & Ortalamalar:</span>
                  <span className="text-slate-100 font-medium">{result.technicalAnalysis?.macdStatus}</span>
                </div>

                {/* Support & Resistance */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-emerald-950/20 border border-emerald-800/30 p-2.5 rounded-xl">
                    <span className="text-[11px] font-bold text-emerald-400 block mb-1">Destek Seviyeleri</span>
                    <ul className="space-y-1 text-slate-300 font-mono">
                      {result.technicalAnalysis?.supportLevels?.map((sup, i) => (
                        <li key={i}>• {sup}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-rose-950/20 border border-rose-800/30 p-2.5 rounded-xl">
                    <span className="text-[11px] font-bold text-rose-400 block mb-1">Direnç Seviyeleri</span>
                    <ul className="space-y-1 text-slate-300 font-mono">
                      {result.technicalAnalysis?.resistanceLevels?.map((res, i) => (
                        <li key={i}>• {res}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Fundamental Analysis Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-indigo-400" /> Temel Analiz & Bilanço
              </h3>

              <div className="space-y-3 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">Finansal Sağlık & Kârlılık:</span>
                  <span className="text-slate-100 font-medium">{result.fundamentalAnalysis?.financialHealth}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">Çarpanlar (F/K, PD/DD):</span>
                  <span className="text-slate-100 font-medium">{result.fundamentalAnalysis?.valuation}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">Son KAP & Haber Etkisi:</span>
                  <span className="text-slate-100 font-medium">{result.fundamentalAnalysis?.recentNewsImpact}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">Büyüme Beklentisi:</span>
                  <span className="text-slate-100 font-medium">{result.fundamentalAnalysis?.growthOutlook}</span>
                </div>
              </div>
            </div>

            {/* Actionable Strategy Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-400" /> Eylem Planı & Strateji
              </h3>

              <div className="space-y-3 text-xs">
                <div className="bg-indigo-950/40 p-3 rounded-xl border border-indigo-800/50">
                  <span className="text-indigo-300 block mb-0.5 font-bold">Önerilen Strateji:</span>
                  <span className="text-slate-100 leading-relaxed block">{result.actionablePlan?.recommendedStrategy}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">Uygun Alım / Giriş Bölgesi:</span>
                  <span className="text-emerald-400 font-mono font-bold">{result.actionablePlan?.entryZone}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">Kâr Alma Bölgesi:</span>
                  <span className="text-blue-400 font-mono font-bold">{result.actionablePlan?.takeProfitZone}</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 font-semibold">Risk Yönetim Tavsiyesi:</span>
                  <span className="text-slate-200">{result.actionablePlan?.riskManagementAdvice}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Drivers & Risks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Positive Drivers */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> Yükselişi Tetikleyen Katalizörler & Faktörler
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {result.keyDrivers?.map((driver, i) => (
                  <li key={i} className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Risks */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" /> Dikkat Edilmesi Gereken Risk Faktörleri
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {result.potentialRisks?.map((risk, i) => (
                  <li key={i} className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Grounding News Sources */}
          {result.groundingSources && result.groundingSources.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Search className="w-4 h-4" /> Google Arama Taraması & Haber Kanıtları
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.groundingSources.map((src, i) => (
                  <a
                    key={i}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-slate-950 hover:bg-slate-800 border border-slate-800 text-blue-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

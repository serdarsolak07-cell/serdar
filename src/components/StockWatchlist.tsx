import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Sparkles, Filter, Zap, ArrowRight, Eye } from 'lucide-react';
import { WatchlistItem, MarketCategory, StockSignal } from '../types';

interface StockWatchlistProps {
  onSelectTicker: (ticker: string) => void;
}

export const StockWatchlist: React.FC<StockWatchlistProps> = ({ onSelectTicker }) => {
  const [selectedCategory, setSelectedCategory] = useState<MarketCategory | 'HEPSİ'>('HEPSİ');

  const watchlistData: WatchlistItem[] = [
    { ticker: 'THYAO', name: 'Türk Hava Yolları', market: 'BIST', lastPrice: '312.50 TL', change24h: '+2.80%', isPositive: true, aiSignal: 'AL', targetPrice: '360.00 TL' },
    { ticker: 'GARAN', name: 'Garanti BBVA', market: 'BIST', lastPrice: '118.20 TL', change24h: '+0.60%', isPositive: true, aiSignal: 'AL', targetPrice: '135.00 TL' },
    { ticker: 'EREGL', name: 'Ereğli Demir Çelik', market: 'BIST', lastPrice: '48.90 TL', change24h: '-0.85%', isPositive: false, aiSignal: 'BEKLE', targetPrice: '52.00 TL' },
    { ticker: 'SASA', name: 'Sasa Polyester', market: 'BIST', lastPrice: '38.40 TL', change24h: '+3.10%', isPositive: true, aiSignal: 'AL', targetPrice: '46.00 TL' },
    { ticker: 'TUPRS', name: 'Tüpraş Petrol', market: 'BIST', lastPrice: '168.00 TL', change24h: '-1.20%', isPositive: false, aiSignal: 'BEKLE', targetPrice: '185.00 TL' },
    { ticker: 'KCHOL', name: 'Koç Holding', market: 'BIST', lastPrice: '215.00 TL', change24h: '+1.50%', isPositive: true, aiSignal: 'AL', targetPrice: '245.00 TL' },
    { ticker: 'ASELS', name: 'Aselsan', market: 'BIST', lastPrice: '64.30 TL', change24h: '+4.20%', isPositive: true, aiSignal: 'AL', targetPrice: '75.00 TL' },
    { ticker: 'AKBNK', name: 'Akbank', market: 'BIST', lastPrice: '58.70 TL', change24h: '-0.40%', isPositive: false, aiSignal: 'BEKLE', targetPrice: '66.00 TL' },
    { ticker: 'BTC', name: 'Bitcoin (BTC/USDT)', market: 'KRIPTO', lastPrice: '$96,450', change24h: '+4.20%', isPositive: true, aiSignal: 'AL', targetPrice: '$105,000' },
    { ticker: 'ETH', name: 'Ethereum (ETH/USDT)', market: 'KRIPTO', lastPrice: '$2,820', change24h: '+1.90%', isPositive: true, aiSignal: 'AL', targetPrice: '$3,200' },
    { ticker: 'SOL', name: 'Solana (SOL/USDT)', market: 'KRIPTO', lastPrice: '$198.50', change24h: '-2.10%', isPositive: false, aiSignal: 'BEKLE', targetPrice: '$220.00' },
    { ticker: 'NVDA', name: 'Nvidia Corp', market: 'ABD', lastPrice: '$138.20', change24h: '+3.40%', isPositive: true, aiSignal: 'AL', targetPrice: '$160.00' },
    { ticker: 'AAPL', name: 'Apple Inc', market: 'ABD', lastPrice: '$224.50', change24h: '+0.20%', isPositive: true, aiSignal: 'BEKLE', targetPrice: '$240.00' },
    { ticker: 'TSLA', name: 'Tesla Motors', market: 'ABD', lastPrice: '$210.80', change24h: '-3.10%', isPositive: false, aiSignal: 'SAT', targetPrice: '$190.00' },
  ];

  const filteredList = selectedCategory === 'HEPSİ'
    ? watchlistData
    : watchlistData.filter((item) => item.market === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              Popüler Hisseler & Yapay Zeka Sinyal Takip Listesi
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              BIST 100, Kripto ve küresel hisse senetlerinin anlık fiyatı ve yapay zeka tarafından hesaplanmış sinyalleri.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
            <Filter className="w-3.5 h-3.5 text-slate-400 ml-2" />
            {(['HEPSİ', 'BIST', 'KRIPTO', 'ABD'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedCategory === cat ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Watchlist Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Sembol / Şirket</th>
                <th className="py-3.5 px-4">Piyasa</th>
                <th className="py-3.5 px-4">Son Fiyat</th>
                <th className="py-3.5 px-4">24s Değişim</th>
                <th className="py-3.5 px-4">Yapay Zeka Sinyali</th>
                <th className="py-3.5 px-4">Tahmini Hedef</th>
                <th className="py-3.5 px-4 text-right">Aksiyon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {filteredList.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-white font-mono text-sm">{item.ticker}</div>
                    <div className="text-[11px] text-slate-400">{item.name}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="bg-slate-950 text-slate-300 px-2.5 py-1 rounded-md border border-slate-800 text-[10px] font-mono">
                      {item.market}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-white font-bold">{item.lastPrice}</td>
                  <td className="py-3.5 px-4">
                    <span className={`font-mono font-bold flex items-center gap-1 ${item.isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {item.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      {item.change24h}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    {item.aiSignal === 'AL' && (
                      <span className="px-3 py-1 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 font-black tracking-wide text-xs">
                        🟢 AL
                      </span>
                    )}
                    {item.aiSignal === 'BEKLE' && (
                      <span className="px-3 py-1 rounded-lg bg-amber-950 text-amber-400 border border-amber-800 font-black tracking-wide text-xs">
                        🟡 BEKLE
                      </span>
                    )}
                    {item.aiSignal === 'SAT' && (
                      <span className="px-3 py-1 rounded-lg bg-rose-950 text-rose-400 border border-rose-800 font-black tracking-wide text-xs">
                        🔴 SAT
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-200">{item.targetPrice}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => onSelectTicker(item.ticker)}
                      className="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-xl border border-indigo-500/30 text-xs transition-all flex items-center gap-1 ml-auto"
                    >
                      <Zap className="w-3 h-3 text-emerald-400" /> Detaylı Analiz
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

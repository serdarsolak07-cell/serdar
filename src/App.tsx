import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StockAnalyzer } from './components/StockAnalyzer';
import { StockWatchlist } from './components/StockWatchlist';
import { StockAIChat } from './components/StockAIChat';
import { AIEngine } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'analyzer' | 'watchlist'>('analyzer');
  const [selectedTicker, setSelectedTicker] = useState<string>('THYAO');
  const [aiEngine, setAiEngine] = useState<AIEngine>('deepseek');
  const [deepseekApiKey, setDeepseekApiKey] = useState<string>(() => {
    return localStorage.getItem('DEEPSEEK_API_KEY') || '';
  });

  const handleSetDeepseekKey = (key: string) => {
    setDeepseekApiKey(key);
    localStorage.setItem('DEEPSEEK_API_KEY', key);
  };

  const handleSelectTicker = (ticker: string) => {
    setSelectedTicker(ticker);
    setActiveTab('analyzer');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-32 selection:bg-emerald-500 selection:text-white">
      {/* Financial Terminal Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSelectTicker={handleSelectTicker}
        aiEngine={aiEngine}
        setAiEngine={setAiEngine}
        deepseekApiKey={deepseekApiKey}
        setDeepseekApiKey={handleSetDeepseekKey}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'analyzer' && (
          <StockAnalyzer
            initialTicker={selectedTicker}
            aiEngine={aiEngine}
            deepseekApiKey={deepseekApiKey}
          />
        )}

        {activeTab === 'watchlist' && (
          <StockWatchlist onSelectTicker={handleSelectTicker} />
        )}
      </main>

      {/* Sayfa Altı Yapay Zeka Borsa Soru-Cevap & Danışman Asistanı */}
      <StockAIChat
        activeTicker={selectedTicker}
        onSelectTicker={handleSelectTicker}
        aiEngine={aiEngine}
        deepseekApiKey={deepseekApiKey}
      />
    </div>
  );
}

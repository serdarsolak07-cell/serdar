export type StockSignal = 'AL' | 'BEKLE' | 'SAT';
export type TimeFrame = 'Kısa Vadeli (1-7 Gün)' | 'Orta Vadeli (1-3 Ay)' | 'Uzun Vadeli (6+ Ay)';
export type MarketCategory = 'BIST' | 'KRIPTO' | 'ABD' | 'EMTIA';
export type AIEngine = 'auto' | 'deepseek' | 'gemini';

export interface GroundingSource {
  title: string;
  url: string;
}

export interface StockAnalysisRequest {
  ticker: string;
  marketCategory: MarketCategory;
  timeFrame: TimeFrame;
  currentPrice?: string;
  userQuery?: string;
  aiEngine?: AIEngine;
  deepseekApiKey?: string;
}

export interface StockAnalysisResponse {
  id: string;
  timestamp: string;
  ticker: string;
  companyName: string;
  marketCategory: MarketCategory;
  timeFrame: TimeFrame;
  signal: StockSignal; // 'AL' | 'BEKLE' | 'SAT'
  confidenceScore: number; // 0 - 100
  targetPrice: string;
  stopLossPrice: string;
  riskLevel: 'Düşük Risk' | 'Orta Risk' | 'Yüksek Risk' | 'Aşırı Yüksek Risk';
  engineUsed: string; // e.g. 'DeepSeek V4 Flash' or 'Gemini 3.6 Flash'
  
  executiveSummary: string;
  technicalAnalysis: {
    trend: string;
    rsiStatus: string;
    macdStatus: string;
    movingAverages: string;
    supportLevels: string[];
    resistanceLevels: string[];
  };
  fundamentalAnalysis: {
    financialHealth: string;
    valuation: string; // F/K, PD/DD etc.
    recentNewsImpact: string;
    growthOutlook: string;
  };
  actionablePlan: {
    recommendedStrategy: string;
    entryZone: string;
    takeProfitZone: string;
    riskManagementAdvice: string;
  };
  keyDrivers: string[];
  potentialRisks: string[];
  groundingSources?: GroundingSource[];
  latencyMs: number;
}

export interface WatchlistItem {
  ticker: string;
  name: string;
  market: MarketCategory;
  lastPrice: string;
  change24h: string;
  isPositive: boolean;
  aiSignal: StockSignal;
  targetPrice: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  signalContext?: StockSignal;
  engineUsed?: string;
  groundingSources?: GroundingSource[];
  suggestedQuestions?: string[];
}

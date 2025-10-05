export type EmotionType = 
  | 'ansioso'
  | 'confiante'
  | 'cansado'
  | 'focado'
  | 'estressado'
  | 'calmo'
  | 'impaciente'
  | 'disciplinado'
  | 'greedy'
  | 'medroso'
  | 'euforico'
  | 'frustrado';

export type TradeResult = 'ganho' | 'perda' | 'neutro';

export interface TradeData {
  id: string;
  date: string;
  time: string;
  emotionsBefore: EmotionType[];
  emotionsAfter: EmotionType[];
  result: TradeResult;
  notes: string;
  images: string[]; // Base64 encoded images
  createdAt: string;
}

export interface EmotionAnalysis {
  emotion: EmotionType;
  frequency: number;
  avgResult: number; // -1 for loss, 0 for neutral, 1 for gain
  correlation: number;
}

export interface DashboardMetrics {
  totalTrades: number;
  totalGains: number;
  totalLosses: number;
  totalNeutral: number;
  winRate: number;
  predominantEmotions: EmotionType[];
  bestEmotions: EmotionType[];
  worstEmotions: EmotionType[];
}

export interface ChartData {
  date: string;
  emotions: EmotionType[];
  result: TradeResult;
  resultValue: number;
}

export type PageType = 'diary' | 'insights' | 'charts' | 'settings';

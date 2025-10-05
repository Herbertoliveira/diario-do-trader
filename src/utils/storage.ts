import { TradeData } from '../types';

const STORAGE_KEY = 'diario-do-trader-trades';

export const getStoredTrades = (): TradeData[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading trades from storage:', error);
    return [];
  }
};

export const storeTrades = (trades: TradeData[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trades));
  } catch (error) {
    console.error('Error saving trades to storage:', error);
  }
};

export const exportToCSV = (trades: TradeData[]): string => {
  const headers = [
    'Data',
    'Hora',
    'Emoções Antes',
    'Emoções Depois',
    'Resultado',
    'Notas',
    'Data de Criação'
  ];

  const rows = trades.map(trade => [
    trade.date,
    trade.time,
    trade.emotionsBefore.join('; '),
    trade.emotionsAfter.join('; '),
    trade.result,
    trade.notes,
    trade.createdAt
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(field => `"${field}"`).join(','))
    .join('\n');

  return csvContent;
};

export const downloadCSV = (trades: TradeData[]): void => {
  const csvContent = exportToCSV(trades);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `diario-trader-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR');
};

export const formatTime = (timeString: string): string => {
  return timeString;
};

export const getEmotionIcon = (emotion: string): string => {
  const emotionIcons: Record<string, string> = {
    ansioso: '😰',
    confiante: '😎',
    cansado: '😴',
    focado: '🎯',
    estressado: '😤',
    calmo: '😌',
    impaciente: '😬',
    disciplinado: '💪',
    greedy: '💰',
    medroso: '😨',
    euforico: '🤩',
    frustrado: '😠'
  };
  
  return emotionIcons[emotion] || '😐';
};

export const getEmotionColor = (emotion: string): string => {
  const emotionColors: Record<string, string> = {
    ansioso: '#f59e0b',
    confiante: '#10b981',
    cansado: '#6b7280',
    focado: '#3b82f6',
    estressado: '#ef4444',
    calmo: '#8b5cf6',
    impaciente: '#f97316',
    disciplinado: '#059669',
    greedy: '#eab308',
    medroso: '#dc2626',
    euforico: '#ec4899',
    frustrado: '#b91c1c'
  };
  
  return emotionColors[emotion] || '#6b7280';
};

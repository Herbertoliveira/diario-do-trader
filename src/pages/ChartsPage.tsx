import React, { useState, useMemo } from 'react';
import { BarChart3, TrendingUp, Calendar, Filter } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TradeData, EmotionType, ChartData } from '../types';
import { getEmotionColor, formatDate } from '../utils/storage';
import './ChartsPage.css';

interface ChartsPageProps {
  trades: TradeData[];
}

const ChartsPage: React.FC<ChartsPageProps> = ({ trades }) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'all'>('all');
  const [selectedChart, setSelectedChart] = useState<'emotions' | 'results' | 'correlation'>('emotions');

  const filteredTrades = useMemo(() => {
    if (selectedPeriod === 'all') return trades;
    
    const now = new Date();
    const filterDate = new Date();
    
    if (selectedPeriod === 'week') {
      filterDate.setDate(now.getDate() - 7);
    } else if (selectedPeriod === 'month') {
      filterDate.setMonth(now.getMonth() - 1);
    }
    
    return trades.filter(trade => new Date(trade.date) >= filterDate);
  }, [trades, selectedPeriod]);

  const emotionEvolutionData = useMemo(() => {
    const emotionCounts = new Map<string, Map<string, number>>();
    
    filteredTrades.forEach(trade => {
      const date = trade.date;
      [...trade.emotionsBefore, ...trade.emotionsAfter].forEach(emotion => {
        if (!emotionCounts.has(emotion)) {
          emotionCounts.set(emotion, new Map());
        }
        const emotionMap = emotionCounts.get(emotion)!;
        emotionMap.set(date, (emotionMap.get(date) || 0) + 1);
      });
    });

    const dates = Array.from(new Set(filteredTrades.map(t => t.date))).sort();
    const emotions = Array.from(emotionCounts.keys());
    
    return dates.map(date => {
      const dataPoint: any = { date: formatDate(date) };
      emotions.forEach(emotion => {
        dataPoint[emotion] = emotionCounts.get(emotion)?.get(date) || 0;
      });
      return dataPoint;
    });
  }, [filteredTrades]);

  const resultsData = useMemo(() => {
    const results = filteredTrades.reduce((acc, trade) => {
      acc[trade.result] = (acc[trade.result] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return [
      { name: 'Ganhos', value: results.ganho || 0, color: '#10b981' },
      { name: 'Perdas', value: results.perda || 0, color: '#ef4444' },
      { name: 'Neutros', value: results.neutro || 0, color: '#6b7280' }
    ];
  }, [filteredTrades]);

  const emotionCorrelationData = useMemo(() => {
    const emotionStats = new Map<EmotionType, { count: number; gains: number; losses: number }>();
    
    filteredTrades.forEach(trade => {
      [...trade.emotionsBefore, ...trade.emotionsAfter].forEach(emotion => {
        if (!emotionStats.has(emotion)) {
          emotionStats.set(emotion, { count: 0, gains: 0, losses: 0 });
        }
        const stats = emotionStats.get(emotion)!;
        stats.count++;
        if (trade.result === 'ganho') stats.gains++;
        if (trade.result === 'perda') stats.losses++;
      });
    });

    return Array.from(emotionStats.entries()).map(([emotion, stats]) => ({
      emotion,
      count: stats.count,
      winRate: stats.count > 0 ? (stats.gains / stats.count) * 100 : 0,
      lossRate: stats.count > 0 ? (stats.losses / stats.count) * 100 : 0,
      color: getEmotionColor(emotion)
    })).sort((a, b) => b.count - a.count).slice(0, 8);
  }, [filteredTrades]);

  const dailyResultsData = useMemo(() => {
    const dailyResults = new Map<string, { gains: number; losses: number; neutrals: number }>();
    
    filteredTrades.forEach(trade => {
      const date = trade.date;
      if (!dailyResults.has(date)) {
        dailyResults.set(date, { gains: 0, losses: 0, neutrals: 0 });
      }
      const dayResults = dailyResults.get(date)!;
      if (trade.result === 'ganho') dayResults.gains++;
      else if (trade.result === 'perda') dayResults.losses++;
      else dayResults.neutrals++;
    });

    return Array.from(dailyResults.entries())
      .map(([date, results]) => ({
        date: formatDate(date),
        ganhos: results.gains,
        perdas: results.losses,
        neutros: results.neutrals
      }))
      .sort((a, b) => new Date(a.date.split('/').reverse().join('-')).getTime() - new Date(b.date.split('/').reverse().join('-')).getTime());
  }, [filteredTrades]);

  const renderEmotionChart = () => {
    if (emotionEvolutionData.length === 0) return null;

    const emotions = Object.keys(emotionEvolutionData[0]).filter(key => key !== 'date');
    
    return (
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={emotionEvolutionData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          {emotions.map(emotion => (
            <Line
              key={emotion}
              type="monotone"
              dataKey={emotion}
              stroke={getEmotionColor(emotion)}
              strokeWidth={2}
              name={emotion}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    );
  };

  const renderResultsChart = () => {
    if (resultsData.length === 0) return null;

    return (
      <div className="charts-grid">
        <div className="chart-container">
          <h3>Distribuição de Resultados</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={resultsData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {resultsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Resultados Diários</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyResultsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="ganhos" stackId="a" fill="#10b981" name="Ganhos" />
              <Bar dataKey="perdas" stackId="a" fill="#ef4444" name="Perdas" />
              <Bar dataKey="neutros" stackId="a" fill="#6b7280" name="Neutros" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  const renderCorrelationChart = () => {
    if (emotionCorrelationData.length === 0) return null;

    return (
      <div className="charts-grid">
        <div className="chart-container">
          <h3>Frequência de Emoções</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={emotionCorrelationData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="emotion" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Taxa de Acerto por Emoção</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={emotionCorrelationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="emotion" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="winRate" fill="#10b981" name="Taxa de Acerto (%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  if (trades.length === 0) {
    return (
      <div className="charts-page">
        <div className="page-header">
          <h1>Gráficos e Análises</h1>
        </div>
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h3>Nenhum dado para visualizar</h3>
          <p>Registre algumas operações no diário para ver gráficos e análises visuais dos seus padrões.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="charts-page">
      <div className="page-header">
        <h1>Gráficos e Análises</h1>
        <div className="chart-controls">
          <div className="control-group">
            <Filter size={16} />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as any)}
              className="form-input"
            >
              <option value="week">Última semana</option>
              <option value="month">Último mês</option>
              <option value="all">Todos os dados</option>
            </select>
          </div>
        </div>
      </div>

      <div className="chart-tabs">
        <button
          className={`tab-btn ${selectedChart === 'emotions' ? 'active' : ''}`}
          onClick={() => setSelectedChart('emotions')}
        >
          <BarChart3 size={20} />
          Evolução Emocional
        </button>
        <button
          className={`tab-btn ${selectedChart === 'results' ? 'active' : ''}`}
          onClick={() => setSelectedChart('results')}
        >
          <TrendingUp size={20} />
          Resultados
        </button>
        <button
          className={`tab-btn ${selectedChart === 'correlation' ? 'active' : ''}`}
          onClick={() => setSelectedChart('correlation')}
        >
          <Calendar size={20} />
          Correlações
        </button>
      </div>

      <div className="chart-content">
        {selectedChart === 'emotions' && (
          <div className="chart-container">
            <h3>Evolução das Emoções ao Longo do Tempo</h3>
            {renderEmotionChart()}
          </div>
        )}

        {selectedChart === 'results' && renderResultsChart()}

        {selectedChart === 'correlation' && renderCorrelationChart()}
      </div>

      <div className="chart-summary">
        <div className="summary-card card">
          <h3>Resumo do Período</h3>
          <div className="summary-stats">
            <div className="summary-stat">
              <span className="stat-label">Operações:</span>
              <span className="stat-value">{filteredTrades.length}</span>
            </div>
            <div className="summary-stat">
              <span className="stat-label">Ganhos:</span>
              <span className="stat-value positive">{filteredTrades.filter(t => t.result === 'ganho').length}</span>
            </div>
            <div className="summary-stat">
              <span className="stat-label">Perdas:</span>
              <span className="stat-value negative">{filteredTrades.filter(t => t.result === 'perda').length}</span>
            </div>
            <div className="summary-stat">
              <span className="stat-label">Taxa de Acerto:</span>
              <span className="stat-value">
                {filteredTrades.length > 0 
                  ? ((filteredTrades.filter(t => t.result === 'ganho').length / filteredTrades.length) * 100).toFixed(1)
                  : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartsPage;

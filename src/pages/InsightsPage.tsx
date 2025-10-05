import React, { useState, useEffect } from 'react';
import { Brain, TrendingUp, TrendingDown, AlertTriangle, Lightbulb, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { TradeData, EmotionType, EmotionAnalysis, DashboardMetrics } from '../types';
import { getEmotionIcon, getEmotionColor } from '../utils/storage';
import './InsightsPage.css';

interface InsightsPageProps {
  trades: TradeData[];
}

const InsightsPage: React.FC<InsightsPageProps> = ({ trades }) => {
  const [analysis, setAnalysis] = useState<EmotionAnalysis[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [insights, setInsights] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (trades.length > 0) {
      analyzeEmotions();
    }
  }, [trades]);

  const analyzeEmotions = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const emotionStats = new Map<EmotionType, { count: number; results: number[] }>();
    
    // Collect emotion statistics
    trades.forEach(trade => {
      const resultValue = trade.result === 'ganho' ? 1 : trade.result === 'perda' ? -1 : 0;
      
      [...trade.emotionsBefore, ...trade.emotionsAfter].forEach(emotion => {
        if (!emotionStats.has(emotion)) {
          emotionStats.set(emotion, { count: 0, results: [] });
        }
        const stats = emotionStats.get(emotion)!;
        stats.count++;
        stats.results.push(resultValue);
      });
    });

    // Calculate analysis
    const emotionAnalysis: EmotionAnalysis[] = Array.from(emotionStats.entries()).map(([emotion, stats]) => {
      const avgResult = stats.results.reduce((sum, result) => sum + result, 0) / stats.results.length;
      const frequency = stats.count / trades.length;
      
      // Calculate correlation (simplified)
      const correlation = avgResult;
      
      return {
        emotion,
        frequency,
        avgResult,
        correlation
      };
    });

    // Sort by correlation (best performing emotions first)
    emotionAnalysis.sort((a, b) => b.correlation - a.correlation);
    
    setAnalysis(emotionAnalysis);

    // Calculate metrics
    const totalTrades = trades.length;
    const totalGains = trades.filter(t => t.result === 'ganho').length;
    const totalLosses = trades.filter(t => t.result === 'perda').length;
    const totalNeutral = trades.filter(t => t.result === 'neutro').length;
    const winRate = totalTrades > 0 ? (totalGains / totalTrades) * 100 : 0;

    // Find predominant emotions
    const emotionCounts = new Map<EmotionType, number>();
    trades.forEach(trade => {
      [...trade.emotionsBefore, ...trade.emotionsAfter].forEach(emotion => {
        emotionCounts.set(emotion, (emotionCounts.get(emotion) || 0) + 1);
      });
    });

    const predominantEmotions = Array.from(emotionCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([emotion]) => emotion);

    const bestEmotions = emotionAnalysis
      .filter(e => e.correlation > 0.1)
      .slice(0, 3)
      .map(e => e.emotion);

    const worstEmotions = emotionAnalysis
      .filter(e => e.correlation < -0.1)
      .slice(0, 3)
      .map(e => e.emotion);

    setMetrics({
      totalTrades,
      totalGains,
      totalLosses,
      totalNeutral,
      winRate,
      predominantEmotions,
      bestEmotions,
      worstEmotions
    });

    // Generate insights
    generateInsights(emotionAnalysis, {
      totalTrades,
      totalGains,
      totalLosses,
      winRate,
      bestEmotions,
      worstEmotions
    });

    setIsAnalyzing(false);
  };

  const generateInsights = (analysis: EmotionAnalysis[], metrics: Partial<DashboardMetrics>) => {
    const newInsights: string[] = [];

    // Win rate insights
    if (metrics.winRate! > 60) {
      newInsights.push("🎯 Excelente taxa de acerto! Você está operando com disciplina.");
    } else if (metrics.winRate! < 40) {
      newInsights.push("⚠️ Taxa de acerto baixa. Considere revisar sua estratégia e controle emocional.");
    }

    // Emotion correlation insights
    if (metrics.bestEmotions!.length > 0) {
      newInsights.push(`💪 Suas melhores operações ocorrem quando você se sente: ${metrics.bestEmotions!.join(', ')}`);
    }

    if (metrics.worstEmotions!.length > 0) {
      newInsights.push(`🚨 Você tende a operar pior quando está: ${metrics.worstEmotions!.join(', ')}`);
    }

    // Specific emotion insights
    const anxiousEmotion = analysis.find(e => e.emotion === 'ansioso');
    if (anxiousEmotion && anxiousEmotion.correlation < -0.2) {
      newInsights.push("😰 Ansiedade está correlacionada com resultados negativos. Pratique técnicas de relaxamento antes de operar.");
    }

    const confidentEmotion = analysis.find(e => e.emotion === 'confiante');
    if (confidentEmotion && confidentEmotion.correlation > 0.2) {
      newInsights.push("😎 Confiança está correlacionada com resultados positivos. Mantenha essa mentalidade!");
    }

    const greedyEmotion = analysis.find(e => e.emotion === 'greedy');
    if (greedyEmotion && greedyEmotion.correlation < -0.1) {
      newInsights.push("💰 Greed pode estar prejudicando suas operações. Defina metas claras e respeite-as.");
    }

    const disciplinedEmotion = analysis.find(e => e.emotion === 'disciplinado');
    if (disciplinedEmotion && disciplinedEmotion.correlation > 0.1) {
      newInsights.push("💪 Disciplina está sendo sua aliada! Continue seguindo seu plano de trading.");
    }

    // Volume insights
    if (metrics.totalTrades! > 20) {
      newInsights.push("📊 Você tem um bom volume de operações para análise. Continue registrando!");
    } else if (metrics.totalTrades! < 5) {
      newInsights.push("📈 Registre mais operações para obter insights mais precisos sobre seus padrões emocionais.");
    }

    setInsights(newInsights);
  };

  if (trades.length === 0) {
    return (
      <div className="insights-page">
        <div className="page-header">
          <h1>Insights de IA</h1>
        </div>
        <div className="empty-state">
          <div className="empty-icon">🧠</div>
          <h3>Nenhum dado para análise</h3>
          <p>Registre algumas operações no diário para receber insights personalizados sobre seus padrões emocionais.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="insights-page">
      <div className="page-header">
        <h1>Insights de IA</h1>
        <div className="analysis-status">
          {isAnalyzing ? (
            <div className="loading">
              <div className="spinner"></div>
              <span>Analisando padrões...</span>
            </div>
          ) : (
            <span className="last-updated">
              Última análise: {new Date().toLocaleTimeString('pt-BR')}
            </span>
          )}
        </div>
      </div>

      {metrics && (
        <div className="metrics-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="metric-card card"
          >
            <div className="metric-header">
              <TrendingUp className="metric-icon" />
              <h3>Taxa de Acerto</h3>
            </div>
            <div className="metric-value">{metrics.winRate.toFixed(1)}%</div>
            <div className="metric-detail">
              {metrics.totalGains} ganhos de {metrics.totalTrades} operações
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="metric-card card"
          >
            <div className="metric-header">
              <Target className="metric-icon" />
              <h3>Operações Totais</h3>
            </div>
            <div className="metric-value">{metrics.totalTrades}</div>
            <div className="metric-detail">
              {metrics.totalGains} ganhos • {metrics.totalLosses} perdas • {metrics.totalNeutral} neutras
            </div>
          </motion.div>
        </div>
      )}

      {insights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="insights-section"
        >
          <h2>
            <Lightbulb size={24} />
            Insights Personalizados
          </h2>
          <div className="insights-list">
            {insights.map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="insight-card card"
              >
                <p>{insight}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {analysis.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="emotion-analysis-section"
        >
          <h2>
            <Brain size={24} />
            Análise Emocional
          </h2>
          <div className="emotion-analysis-grid">
            {analysis.slice(0, 6).map((emotion, index) => (
              <motion.div
                key={emotion.emotion}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="emotion-analysis-card card"
                style={{ borderLeftColor: getEmotionColor(emotion.emotion) }}
              >
                <div className="emotion-header">
                  <span className="emotion-icon">{getEmotionIcon(emotion.emotion)}</span>
                  <h3>{emotion.emotion}</h3>
                </div>
                <div className="emotion-stats">
                  <div className="stat">
                    <span className="stat-label">Frequência:</span>
                    <span className="stat-value">{(emotion.frequency * 100).toFixed(1)}%</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Correlação:</span>
                    <span className={`stat-value ${emotion.correlation > 0 ? 'positive' : emotion.correlation < 0 ? 'negative' : 'neutral'}`}>
                      {emotion.correlation > 0 ? '+' : ''}{emotion.correlation.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="emotion-performance">
                  {emotion.correlation > 0.1 ? (
                    <div className="performance-indicator positive">
                      <TrendingUp size={16} />
                      <span>Boa performance</span>
                    </div>
                  ) : emotion.correlation < -0.1 ? (
                    <div className="performance-indicator negative">
                      <TrendingDown size={16} />
                      <span>Performance ruim</span>
                    </div>
                  ) : (
                    <div className="performance-indicator neutral">
                      <AlertTriangle size={16} />
                      <span>Neutro</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default InsightsPage;

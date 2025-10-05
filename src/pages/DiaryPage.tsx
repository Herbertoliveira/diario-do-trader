import React, { useState } from 'react';
import { Plus, Calendar, Clock, Edit3, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { TradeData, EmotionType, TradeResult } from '../types';
import { getEmotionIcon, formatDate, formatTime } from '../utils/storage';
import ImageUpload from '../components/ImageUpload';
import './DiaryPage.css';

interface DiaryPageProps {
  trades: TradeData[];
  onAddTrade: (trade: Omit<TradeData, 'id'>) => void;
  onUpdateTrade: (id: string, trade: Partial<TradeData>) => void;
  onDeleteTrade: (id: string) => void;
}

const DiaryPage: React.FC<DiaryPageProps> = ({ trades, onAddTrade, onUpdateTrade, onDeleteTrade }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingTrade, setEditingTrade] = useState<TradeData | null>(null);
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    emotionsBefore: [] as EmotionType[],
    emotionsAfter: [] as EmotionType[],
    result: '' as TradeResult | '',
    notes: '',
    images: [] as string[]
  });

  const emotions: EmotionType[] = [
    'ansioso', 'confiante', 'cansado', 'focado',
    'estressado', 'calmo', 'impaciente', 'disciplinado',
    'greedy', 'medroso', 'euforico', 'frustrado'
  ];

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      emotionsBefore: [],
      emotionsAfter: [],
      result: '',
      notes: '',
      images: []
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.result) {
      toast.error('Selecione o resultado da operação');
      return;
    }

    if (formData.emotionsBefore.length === 0) {
      toast.error('Selecione pelo menos uma emoção antes da operação');
      return;
    }

    const tradeData = {
      ...formData,
      result: formData.result as TradeResult,
      createdAt: new Date().toISOString()
    };

    if (editingTrade) {
      onUpdateTrade(editingTrade.id, tradeData);
      toast.success('Operação atualizada com sucesso!');
      setEditingTrade(null);
    } else {
      onAddTrade(tradeData);
      toast.success('Operação registrada com sucesso!');
    }

    resetForm();
    setShowForm(false);
  };

  const handleEdit = (trade: TradeData) => {
    setFormData({
      date: trade.date,
      time: trade.time,
      emotionsBefore: trade.emotionsBefore,
      emotionsAfter: trade.emotionsAfter,
      result: trade.result,
      notes: trade.notes,
      images: trade.images || []
    });
    setEditingTrade(trade);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta operação?')) {
      onDeleteTrade(id);
      toast.success('Operação excluída!');
    }
  };

  const toggleEmotion = (emotion: EmotionType, type: 'before' | 'after') => {
    const currentEmotions = type === 'before' ? formData.emotionsBefore : formData.emotionsAfter;
    const updatedEmotions = currentEmotions.includes(emotion)
      ? currentEmotions.filter(e => e !== emotion)
      : [...currentEmotions, emotion];
    
    setFormData(prev => ({
      ...prev,
      [type === 'before' ? 'emotionsBefore' : 'emotionsAfter']: updatedEmotions
    }));
  };

  const sortedTrades = [...trades].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="diary-page">
      <div className="page-header">
        <h1>Diário do Trader</h1>
        <button 
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setEditingTrade(null);
            setShowForm(true);
          }}
        >
          <Plus size={20} />
          Nova Operação
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="trade-form-container"
          >
            <form onSubmit={handleSubmit} className="trade-form card">
              <div className="form-header">
                <h2>{editingTrade ? 'Editar Operação' : 'Nova Operação'}</h2>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowForm(false);
                    setEditingTrade(null);
                    resetForm();
                  }}
                >
                  Cancelar
                </button>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Calendar size={16} />
                  Data da Operação
                </label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Clock size={16} />
                  Horário da Operação
                </label>
                <input
                  type="time"
                  className="form-input"
                  value={formData.time}
                  onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Emoções Antes da Operação</label>
                <div className="emotion-grid">
                  {emotions.map(emotion => (
                    <button
                      key={emotion}
                      type="button"
                      className={`emotion-btn ${formData.emotionsBefore.includes(emotion) ? 'selected' : ''}`}
                      onClick={() => toggleEmotion(emotion, 'before')}
                    >
                      <span className="emotion-icon">{getEmotionIcon(emotion)}</span>
                      <span className="emotion-name">{emotion}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Emoções Após a Operação</label>
                <div className="emotion-grid">
                  {emotions.map(emotion => (
                    <button
                      key={emotion}
                      type="button"
                      className={`emotion-btn ${formData.emotionsAfter.includes(emotion) ? 'selected' : ''}`}
                      onClick={() => toggleEmotion(emotion, 'after')}
                    >
                      <span className="emotion-icon">{getEmotionIcon(emotion)}</span>
                      <span className="emotion-name">{emotion}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Resultado da Operação</label>
                <div className="result-buttons">
                  <button
                    type="button"
                    className={`result-btn gain ${formData.result === 'ganho' ? 'selected' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, result: 'ganho' }))}
                  >
                    📈 Ganho
                  </button>
                  <button
                    type="button"
                    className={`result-btn loss ${formData.result === 'perda' ? 'selected' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, result: 'perda' }))}
                  >
                    📉 Perda
                  </button>
                  <button
                    type="button"
                    className={`result-btn neutral ${formData.result === 'neutro' ? 'selected' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, result: 'neutro' }))}
                  >
                    ➖ Neutro
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Edit3 size={16} />
                  Notas Adicionais
                </label>
                <textarea
                  className="form-input form-textarea"
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Descreva detalhes sobre a operação, estratégia utilizada, lições aprendidas..."
                />
              </div>

              <div className="form-group">
                <ImageUpload
                  images={formData.images}
                  onImagesChange={(images) => setFormData(prev => ({ ...prev, images }))}
                  maxImages={3}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingTrade ? 'Atualizar' : 'Salvar'} Operação
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="trades-list">
        {sortedTrades.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <h3>Nenhuma operação registrada</h3>
            <p>Comece registrando sua primeira operação para acompanhar suas emoções e resultados.</p>
          </div>
        ) : (
          sortedTrades.map(trade => (
            <motion.div
              key={trade.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="trade-card card fade-in"
            >
              <div className="trade-header">
                <div className="trade-date">
                  <Calendar size={16} />
                  {formatDate(trade.date)} às {formatTime(trade.time)}
                </div>
                <div className="trade-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => handleEdit(trade)}
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(trade.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="trade-emotions">
                <div className="emotion-section">
                  <h4>Antes: {trade.emotionsBefore.map(e => getEmotionIcon(e)).join(' ')}</h4>
                  <p>{trade.emotionsBefore.join(', ')}</p>
                </div>
                <div className="emotion-section">
                  <h4>Depois: {trade.emotionsAfter.map(e => getEmotionIcon(e)).join(' ')}</h4>
                  <p>{trade.emotionsAfter.join(', ')}</p>
                </div>
              </div>

              <div className={`trade-result ${trade.result}`}>
                <span className="result-icon">
                  {trade.result === 'ganho' ? '📈' : trade.result === 'perda' ? '📉' : '➖'}
                </span>
                <span className="result-text">
                  {trade.result === 'ganho' ? 'Ganho' : trade.result === 'perda' ? 'Perda' : 'Neutro'}
                </span>
              </div>

              {trade.notes && (
                <div className="trade-notes">
                  <h4>Notas:</h4>
                  <p>{trade.notes}</p>
                </div>
              )}

              {trade.images && trade.images.length > 0 && (
                <div className="trade-images">
                  <h4>Prints do Gráfico:</h4>
                  <div className="images-grid">
                    {trade.images.map((image, index) => (
                      <div key={index} className="trade-image-item">
                        <img 
                          src={image} 
                          alt={`Print ${index + 1}`}
                          onClick={() => {
                            const modal = document.createElement('div');
                            modal.className = 'image-modal';
                            modal.innerHTML = `
                              <div class="modal-overlay" onclick="this.parentElement.remove()">
                                <div class="modal-content" onclick="event.stopPropagation()">
                                  <button class="modal-close" onclick="this.closest('.image-modal').remove()">×</button>
                                  <img src="${image}" alt="Print ${index + 1}" />
                                </div>
                              </div>
                            `;
                            document.body.appendChild(modal);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default DiaryPage;

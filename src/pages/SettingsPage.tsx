import React, { useState } from 'react';
import { Settings, Moon, Sun, Download, Bell, Trash2, AlertTriangle, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { TradeData } from '../types';
import { downloadCSV } from '../utils/storage';
import { downloadPDF } from '../utils/pdfExport';
import './SettingsPage.css';

interface SettingsPageProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ isDarkMode, onToggleTheme }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [exportFormat, setExportFormat] = useState<'csv' | 'pdf'>('csv');

  const handleExportData = async () => {
    try {
      const trades = JSON.parse(localStorage.getItem('diario-do-trader-trades') || '[]');
      if (trades.length === 0) {
        toast.error('Nenhum dado para exportar');
        return;
      }

      if (exportFormat === 'csv') {
        downloadCSV(trades);
        toast.success('Dados exportados em CSV!');
      } else if (exportFormat === 'pdf') {
        toast.loading('Gerando PDF...', { id: 'pdf-export' });
        await downloadPDF(trades);
        toast.success('PDF gerado com sucesso!', { id: 'pdf-export' });
      }
    } catch (error) {
      toast.error('Erro ao exportar dados: ' + (error as Error).message);
    }
  };

  const handleClearData = () => {
    if (window.confirm('Tem certeza que deseja excluir todos os dados? Esta ação não pode ser desfeita.')) {
      localStorage.removeItem('diario-do-trader-trades');
      toast.success('Todos os dados foram excluídos!');
      // Reload page to reset state
      window.location.reload();
    }
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setNotificationsEnabled(true);
        toast.success('Notificações habilitadas!');
      } else {
        toast.error('Permissão para notificações negada');
      }
    } else {
      toast.error('Seu navegador não suporta notificações');
    }
  };

  const getDataStats = () => {
    try {
      const trades = JSON.parse(localStorage.getItem('diario-do-trader-trades') || '[]');
      return {
        totalTrades: trades.length,
        totalGains: trades.filter((t: TradeData) => t.result === 'ganho').length,
        totalLosses: trades.filter((t: TradeData) => t.result === 'perda').length,
        dataSize: new Blob([JSON.stringify(trades)]).size
      };
    } catch {
      return { totalTrades: 0, totalGains: 0, totalLosses: 0, dataSize: 0 };
    }
  };

  const stats = getDataStats();

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Configurações</h1>
      </div>

      <div className="settings-sections">
        {/* Appearance Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="settings-section card"
        >
          <div className="section-header">
            <Settings size={24} />
            <h2>Aparência</h2>
          </div>
          
          <div className="setting-item">
            <div className="setting-info">
              <h3>Tema</h3>
              <p>Escolha entre modo claro ou escuro</p>
            </div>
            <button
              className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`}
              onClick={onToggleTheme}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              <span>{isDarkMode ? 'Modo Claro' : 'Modo Escuro'}</span>
            </button>
          </div>
        </motion.section>

        {/* Notifications Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="settings-section card"
        >
          <div className="section-header">
            <Bell size={24} />
            <h2>Notificações</h2>
          </div>
          
          <div className="setting-item">
            <div className="setting-info">
              <h3>Lembretes de Registro</h3>
              <p>Receba notificações para lembrar de registrar suas operações</p>
            </div>
            <button
              className={`notification-btn ${notificationsEnabled ? 'enabled' : 'disabled'}`}
              onClick={requestNotificationPermission}
            >
              <Bell size={20} />
              <span>{notificationsEnabled ? 'Habilitado' : 'Habilitar'}</span>
            </button>
          </div>
        </motion.section>

        {/* Data Management Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="settings-section card"
        >
          <div className="section-header">
            <Download size={24} />
            <h2>Gerenciamento de Dados</h2>
          </div>
          
          <div className="setting-item">
            <div className="setting-info">
              <h3>Exportar Dados</h3>
              <p>Baixe seus dados para backup ou análise externa</p>
            </div>
            <div className="export-controls">
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value as 'csv' | 'pdf')}
                className="form-input"
              >
                <option value="csv">CSV</option>
                <option value="pdf">PDF</option>
              </select>
              <button
                className="btn btn-primary"
                onClick={handleExportData}
              >
                {exportFormat === 'pdf' ? (
                  <>
                    <FileText size={16} />
                    Gerar PDF
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    Exportar CSV
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Excluir Todos os Dados</h3>
              <p>Remove permanentemente todos os registros do aplicativo</p>
            </div>
            <button
              className="btn btn-danger"
              onClick={handleClearData}
            >
              <Trash2 size={16} />
              Excluir Dados
            </button>
          </div>
        </motion.section>

        {/* Data Statistics Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="settings-section card"
        >
          <div className="section-header">
            <AlertTriangle size={24} />
            <h2>Estatísticas dos Dados</h2>
          </div>
          
          <div className="data-stats">
            <div className="stat-item">
              <span className="stat-label">Total de Operações:</span>
              <span className="stat-value">{stats.totalTrades}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Ganhos:</span>
              <span className="stat-value positive">{stats.totalGains}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Perdas:</span>
              <span className="stat-value negative">{stats.totalLosses}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Tamanho dos Dados:</span>
              <span className="stat-value">{(stats.dataSize / 1024).toFixed(2)} KB</span>
            </div>
          </div>
        </motion.section>

        {/* App Information Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="settings-section card"
        >
          <div className="section-header">
            <Settings size={24} />
            <h2>Informações do App</h2>
          </div>
          
          <div className="app-info">
            <div className="info-item">
              <span className="info-label">Nome:</span>
              <span className="info-value">Diário do Trader</span>
            </div>
            <div className="info-item">
              <span className="info-label">Versão:</span>
              <span className="info-value">1.0.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">Desenvolvido para:</span>
              <span className="info-value">Traders e Investidores</span>
            </div>
            <div className="info-item">
              <span className="info-label">Objetivo:</span>
              <span className="info-value">Monitoramento emocional e análise de padrões</span>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default SettingsPage;

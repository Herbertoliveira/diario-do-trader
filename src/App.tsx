import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import BottomNavigation from './components/BottomNavigation';
import DiaryPage from './pages/DiaryPage';
import InsightsPage from './pages/InsightsPage';
import ChartsPage from './pages/ChartsPage';
import SettingsPage from './pages/SettingsPage';
import { TradeData, EmotionType, TradeResult } from './types';
import { getStoredTrades, storeTrades } from './utils/storage';
import './App.css';

type PageType = 'diary' | 'insights' | 'charts' | 'settings';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('diary');
  const [trades, setTrades] = useState<TradeData[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Load stored trades
    const storedTrades = getStoredTrades();
    setTrades(storedTrades);

    // Load theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const addTrade = (trade: Omit<TradeData, 'id'>) => {
    const newTrade: TradeData = {
      ...trade,
      id: Date.now().toString(),
    };
    const updatedTrades = [...trades, newTrade];
    setTrades(updatedTrades);
    storeTrades(updatedTrades);
  };

  const updateTrade = (id: string, updatedTrade: Partial<TradeData>) => {
    const updatedTrades = trades.map(trade =>
      trade.id === id ? { ...trade, ...updatedTrade } : trade
    );
    setTrades(updatedTrades);
    storeTrades(updatedTrades);
  };

  const deleteTrade = (id: string) => {
    const updatedTrades = trades.filter(trade => trade.id !== id);
    setTrades(updatedTrades);
    storeTrades(updatedTrades);
  };

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'diary':
        return <DiaryPage trades={trades} onAddTrade={addTrade} onUpdateTrade={updateTrade} onDeleteTrade={deleteTrade} />;
      case 'insights':
        return <InsightsPage trades={trades} />;
      case 'charts':
        return <ChartsPage trades={trades} />;
      case 'settings':
        return <SettingsPage isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />;
      default:
        return <DiaryPage trades={trades} onAddTrade={addTrade} onUpdateTrade={updateTrade} onDeleteTrade={deleteTrade} />;
    }
  };

  return (
    <div className="app">
      <main className="main-content">
        {renderPage()}
      </main>
      <BottomNavigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: isDarkMode ? '#2d2d2d' : '#ffffff',
            color: isDarkMode ? '#ffffff' : '#1a1a1a',
            border: `1px solid ${isDarkMode ? '#404040' : '#e0e0e0'}`,
          },
        }}
      />
    </div>
  );
}

export default App;

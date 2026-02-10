
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import TradeJournal from './components/TradeJournal';
import StrategyGuide from './components/StrategyGuide';
import AIAnalyzer from './components/AIAnalyzer';
import { Trade } from './types';
import { MOCK_TRADES } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [trades, setTrades] = useState<Trade[]>([]);

  useEffect(() => {
    // Load existing trades or use mock
    const saved = localStorage.getItem('sahamtrack_trades');
    if (saved) {
      setTrades(JSON.parse(saved));
    } else {
      setTrades(MOCK_TRADES as any);
    }
  }, []);

  const handleAddTrade = (newTrade: Trade) => {
    const updated = [newTrade, ...trades];
    setTrades(updated);
    localStorage.setItem('sahamtrack_trades', JSON.stringify(updated));
  };

  const handleDeleteTrade = (id: string) => {
    const confirmed = window.confirm('Apakah Anda yakin ingin menghapus data transaksi ini?');
    if (confirmed) {
      const updated = trades.filter(t => t.id !== id);
      setTrades(updated);
      localStorage.setItem('sahamtrack_trades', JSON.stringify(updated));
    }
  };

  const handleClearAllTrades = () => {
    const confirmed = window.confirm('Apakah Anda yakin ingin menghapus SELURUH history trading? Tindakan ini tidak dapat dibatalkan.');
    if (confirmed) {
      setTrades([]);
      localStorage.setItem('sahamtrack_trades', JSON.stringify([]));
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard trades={trades} />;
      case 'journal':
        return (
          <TradeJournal 
            trades={trades} 
            onAddTrade={handleAddTrade} 
            onDeleteTrade={handleDeleteTrade} 
            onClearAllTrades={handleClearAllTrades}
          />
        );
      case 'strategies':
        return <StrategyGuide />;
      case 'ai-analyzer':
        return <AIAnalyzer />;
      default:
        return <Dashboard trades={trades} />;
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      
      {/* Floating Action for quickly adding trades on mobile */}
      {activeTab !== 'journal' && (
        <button 
          onClick={() => setActiveTab('journal')}
          className="md:hidden fixed bottom-6 right-6 bg-emerald-500 w-14 h-14 rounded-full shadow-lg shadow-emerald-500/50 flex items-center justify-center text-white text-2xl"
        >
          +
        </button>
      )}
    </div>
  );
};

export default App;

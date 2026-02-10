
import React, { useState } from 'react';
import { Trade, StrategyType, TradeStatus } from '../types';
import { SECTORS } from '../constants';
import { formatCurrency } from '../utils';

interface TradeJournalProps {
  trades: Trade[];
  onAddTrade: (trade: Trade) => void;
  onDeleteTrade: (id: string) => void;
  onClearAllTrades: () => void;
}

const TradeJournal: React.FC<TradeJournalProps> = ({ trades, onAddTrade, onDeleteTrade, onClearAllTrades }) => {
  const [showForm, setShowForm] = useState(false);
  const [newTrade, setNewTrade] = useState<Partial<Trade>>({
    ticker: '',
    date: new Date().toISOString().split('T')[0],
    type: StrategyType.SCALPING,
    entryPrice: 0,
    exitPrice: 0,
    quantity: 0,
    sector: SECTORS[0],
    journal: '',
    psychology: 'Analysis',
    errors: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry = Number(newTrade.entryPrice);
    const exit = Number(newTrade.exitPrice);
    const qty = Number(newTrade.quantity);
    const netProfit = (exit - entry) * qty;
    
    const trade: Trade = {
      ...newTrade,
      id: Math.random().toString(36).substr(2, 9),
      netProfit,
      status: netProfit > 0 ? TradeStatus.WIN : netProfit < 0 ? TradeStatus.LOSS : TradeStatus.BREAKEVEN,
    } as Trade;
    
    onAddTrade(trade);
    setShowForm(false);
    setNewTrade({
      ticker: '',
      date: new Date().toISOString().split('T')[0],
      type: StrategyType.SCALPING,
      entryPrice: 0,
      exitPrice: 0,
      quantity: 0,
      sector: SECTORS[0],
      journal: '',
      psychology: 'Analysis',
      errors: [],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-2xl font-bold">Trading Journal</h2>
        <div className="flex gap-2">
          {trades.length > 0 && (
            <button 
              onClick={onClearAllTrades}
              className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 px-4 py-2 rounded-lg font-medium transition-colors border border-rose-500/20"
            >
              Hapus Semua
            </button>
          )}
          <button 
            onClick={() => setShowForm(!showForm)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-emerald-500/20"
          >
            {showForm ? 'Batal' : '+ Tambah Transaksi'}
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Kode Saham (Ticker)</label>
            <input 
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none text-white"
              placeholder="Contoh: BBRI"
              value={newTrade.ticker}
              onChange={e => setNewTrade({...newTrade, ticker: e.target.value.toUpperCase()})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Tanggal</label>
            <input 
              type="date"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white"
              value={newTrade.date}
              onChange={e => setNewTrade({...newTrade, date: e.target.value})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Strategi</label>
            <select 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white"
              value={newTrade.type}
              onChange={e => setNewTrade({...newTrade, type: e.target.value as StrategyType})}
            >
              {Object.values(StrategyType).map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Harga Beli (Entry)</label>
            <input 
              type="number"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white"
              value={newTrade.entryPrice}
              onChange={e => setNewTrade({...newTrade, entryPrice: Number(e.target.value)})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Harga Jual (Exit)</label>
            <input 
              type="number"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white"
              value={newTrade.exitPrice}
              onChange={e => setNewTrade({...newTrade, exitPrice: Number(e.target.value)})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-400">Jumlah (Lot)</label>
            <input 
              type="number"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white"
              value={newTrade.quantity}
              onChange={e => setNewTrade({...newTrade, quantity: Number(e.target.value)})}
            />
          </div>
          <div className="space-y-1 lg:col-span-1">
             <label className="text-sm text-slate-400">Sektor</label>
             <select 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white"
              value={newTrade.sector}
              onChange={e => setNewTrade({...newTrade, sector: e.target.value})}
            >
              {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="space-y-1 lg:col-span-1">
             <label className="text-sm text-slate-400">Psikologi</label>
             <select 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white"
              value={newTrade.psychology}
              onChange={e => setNewTrade({...newTrade, psychology: e.target.value})}
            >
              <option value="Analysis">Pure Analysis</option>
              <option value="FOMO">FOMO (Takut Ketinggalan)</option>
              <option value="Bisikan Teman">Bisikan Teman / Influencer</option>
              <option value="Revenge">Balas Dendam (Revenge Trade)</option>
            </select>
          </div>
          <div className="space-y-1 lg:col-span-1">
            <label className="text-sm text-slate-400">Catatan / Journal</label>
            <textarea 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 h-10 text-white"
              placeholder="Kenapa anda beli/jual?"
              value={newTrade.journal}
              onChange={e => setNewTrade({...newTrade, journal: e.target.value})}
            />
          </div>
          <div className="col-span-full">
            <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 py-3 rounded-lg font-bold text-white transition-all transform active:scale-95 shadow-lg shadow-emerald-500/20">
              Simpan Transaksi
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-800 shadow-2xl">
        <table className="w-full text-left bg-slate-900">
          <thead className="bg-slate-800 text-slate-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Tanggal</th>
              <th className="px-6 py-4">Ticker</th>
              <th className="px-6 py-4">Strategi</th>
              <th className="px-6 py-4">Net P/L</th>
              <th className="px-6 py-4">Psikologi</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Hapus</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {trades.map(trade => (
              <tr key={trade.id} className="hover:bg-slate-800/50 transition-colors group">
                <td className="px-6 py-4 text-sm text-slate-300">{trade.date}</td>
                <td className="px-6 py-4 font-bold text-white">{trade.ticker}</td>
                <td className="px-6 py-4 text-sm text-slate-400">{trade.type}</td>
                <td className={`px-6 py-4 font-semibold ${trade.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCurrency(trade.netProfit)}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold ${
                    trade.psychology === 'Analysis' ? 'bg-blue-500/10 text-blue-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {trade.psychology}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    trade.status === 'Win' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {trade.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button 
                    onClick={() => onDeleteTrade(trade.id)}
                    className="text-slate-500 hover:text-rose-400 p-2 rounded-lg hover:bg-rose-400/10 transition-all focus:outline-none"
                    title="Hapus Saham dari Portofolio"
                  >
                    <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
            {trades.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-500 italic">
                  Belum ada data transaksi. Klik '+ Tambah Transaksi' untuk merekam history trading anda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TradeJournal;

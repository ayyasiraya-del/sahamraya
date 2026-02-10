
import { Trade, DashboardStats, TradeStatus } from './types';

export const calculateStats = (trades: Trade[]): DashboardStats => {
  const totalTrades = trades.length;
  if (totalTrades === 0) {
    return {
      winRate: 0,
      totalTrades: 0,
      profitTrades: 0,
      lossTrades: 0,
      totalProfit: 0,
      totalLoss: 0,
      avgProfit: 0,
      avgLoss: 0,
      plRatio: 0,
      equityCurve: []
    };
  }

  const wins = trades.filter(t => t.status === TradeStatus.WIN);
  const losses = trades.filter(t => t.status === TradeStatus.LOSS);
  
  const totalProfit = wins.reduce((acc, t) => acc + t.netProfit, 0);
  const totalLoss = Math.abs(losses.reduce((acc, t) => acc + t.netProfit, 0));
  
  const avgProfit = wins.length > 0 ? totalProfit / wins.length : 0;
  const avgLoss = losses.length > 0 ? totalLoss / losses.length : 0;

  // Equity Curve calculation
  let currentEquity = 0;
  const equityCurve = trades
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(t => {
      currentEquity += t.netProfit;
      return { date: t.date, equity: currentEquity };
    });

  return {
    winRate: (wins.length / totalTrades) * 100,
    totalTrades,
    profitTrades: wins.length,
    lossTrades: losses.length,
    totalProfit,
    totalLoss,
    avgProfit,
    avgLoss,
    plRatio: avgLoss === 0 ? avgProfit : avgProfit / avgLoss,
    equityCurve
  };
};

export const getSectorPerformance = (trades: Trade[]) => {
  const sectors: Record<string, number> = {};
  trades.forEach(t => {
    sectors[t.sector] = (sectors[t.sector] || 0) + t.netProfit;
  });
  return Object.entries(sectors).map(([name, value]) => ({ name, value }));
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value);
};

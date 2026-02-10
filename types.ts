
export enum StrategyType {
  SCALPING = 'Scalping/Fast Trade',
  BSJP = 'BSJP (Beli Sore Jual Pagi)',
  SWING = 'Swing Trading',
  BOW = 'Buy on Weakness'
}

export enum TradeStatus {
  WIN = 'Win',
  LOSS = 'Loss',
  BREAKEVEN = 'Breakeven'
}

export interface Trade {
  id: string;
  ticker: string;
  date: string;
  type: StrategyType;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  sector: string;
  journal: string;
  psychology: string; // FOMO, Analysis, etc.
  errors: string[];
  netProfit: number;
  status: TradeStatus;
}

export interface DashboardStats {
  winRate: number;
  totalTrades: number;
  profitTrades: number;
  lossTrades: number;
  totalProfit: number;
  totalLoss: number;
  avgProfit: number;
  avgLoss: number;
  plRatio: number;
  equityCurve: { date: string; equity: number }[];
}

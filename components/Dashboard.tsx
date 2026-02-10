
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { Trade, DashboardStats } from '../types';
import { calculateStats, getSectorPerformance, formatCurrency } from '../utils';

interface DashboardProps {
  trades: Trade[];
}

const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];

const Dashboard: React.FC<DashboardProps> = ({ trades }) => {
  const stats = calculateStats(trades);
  const sectorData = getSectorPerformance(trades);

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Win Rate" 
          value={`${stats.winRate.toFixed(1)}%`} 
          subtitle={`${stats.profitTrades} Win / ${stats.lossTrades} Loss`}
          color="emerald"
        />
        <MetricCard 
          title="Profit/Loss Ratio" 
          value={stats.plRatio.toFixed(2)} 
          subtitle={`Avg W: ${formatCurrency(stats.avgProfit)}`}
          color="blue"
        />
        <MetricCard 
          title="Net Profit" 
          value={formatCurrency(stats.totalProfit - stats.totalLoss)} 
          subtitle="Cumulative performance"
          color={stats.totalProfit >= stats.totalLoss ? 'emerald' : 'rose'}
        />
        <MetricCard 
          title="Total Trades" 
          value={stats.totalTrades.toString()} 
          subtitle="Total activity recorded"
          color="slate"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Equity Curve */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-6">Equity Curve (IDR)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.equityCurve}>
                <defs>
                  <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickMargin={10} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(val) => `Rp${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }}
                  formatter={(val: number) => formatCurrency(val)}
                />
                <Area type="monotone" dataKey="equity" stroke="#10b981" fillOpacity={1} fill="url(#colorEquity)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Profitability */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-6">Profit per Sektor</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }}
                  formatter={(val: number) => formatCurrency(val)}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Calendar Heatmap Placeholder */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
        <h3 className="text-lg font-semibold mb-6">Kalender Cuan</h3>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 31 }).map((_, i) => (
            <div 
              key={i} 
              className={`h-12 rounded flex items-center justify-center text-xs font-medium ${
                Math.random() > 0.7 ? 'bg-emerald-500/20 text-emerald-400' : 
                Math.random() > 0.8 ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-500'
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ title: string; value: string; subtitle: string; color: string }> = ({ title, value, subtitle, color }) => {
  const colorClasses: Record<string, string> = {
    emerald: 'text-emerald-400',
    rose: 'text-rose-400',
    blue: 'text-blue-400',
    slate: 'text-slate-400'
  };

  return (
    <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <h2 className={`text-2xl font-bold mt-1 ${colorClasses[color]}`}>{value}</h2>
      <p className="text-slate-500 text-xs mt-1">{subtitle}</p>
    </div>
  );
};

export default Dashboard;

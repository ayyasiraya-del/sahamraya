
import React from 'react';
import { STRATEGY_CRITERIA } from '../constants';

const StrategyGuide: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold">Trading Strategies</h2>
        <p className="text-slate-400">Panduan kriteria teknikal untuk setiap gaya trading.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(STRATEGY_CRITERIA).map(([key, data]) => (
          <div key={key} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-emerald-500/50 transition-all group">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{data.title}</h3>
            </div>
            <p className="text-slate-400 text-sm mb-6 italic">{data.focus}</p>
            
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kriteria Saham:</h4>
              <ul className="space-y-2">
                {data.criteria.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-emerald-500 mt-1">•</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StrategyGuide;

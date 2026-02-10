
import React from 'react';
import { StrategyType } from './types';

export const SECTORS = [
  "Finance", "Technology", "Infrastructure", "Energy", "Basic Materials", 
  "Healthcare", "Consumer Cyclical", "Consumer Non-Cyclical", "Transportation", "Properties"
];

export const STRATEGY_CRITERIA = {
  [StrategyType.SCALPING]: {
    title: "Scalping / Fast Trade (Beli Pagi Jual Sore)",
    focus: "Volatilitas & Volume tinggi di pagi hari.",
    criteria: [
      "Top Gainer dengan volume lonjakan >2x rata-rata 20 hari.",
      "Breakout Resistance kuat (09:00 - 09:15).",
      "Saham lapis 2/3 dengan bid-offer tebal.",
      "Indikator: Tape Reading & RSI 5 menit."
    ]
  },
  [StrategyType.BSJP]: {
    title: "BSJP (Beli Sore Jual Pagi)",
    focus: "Closing menguat dengan potensi gap up besok.",
    criteria: [
      "Close = High (Ditutup di level tertinggi).",
      "Lonjakan volume 15 menit terakhir (15:50 - 16:00).",
      "Trending media sosial / katalis berita malam.",
      "Target: Jual jam 09:00 - 09:05 saat euforia."
    ]
  },
  [StrategyType.SWING]: {
    title: "Swing Trading (Hold 3 Hari - 2 Minggu)",
    focus: "Fase uptrend atau awal reversal.",
    criteria: [
      "Harga di atas MA20 and MA50.",
      "Chart Pattern: Cup and Handle, Bullish Flag, Double Bottom.",
      "Big Money Accumulation (Cek Broker Summary).",
      "Target: Profit 5-15%, Stop Loss ketat."
    ]
  },
  [StrategyType.BOW]: {
    title: "Buy on Weakness (BoW)",
    focus: "Beli saat harga terkoreksi ke area support.",
    criteria: [
      "Harga mencapai area Support Kuat / Demand Zone.",
      "Penurunan volume saat koreksi (Dry up volume).",
      "Candlestick Reversal (Hammer, Bullish Engulfing).",
      "Indikator: RSI Oversold (< 30)."
    ]
  }
};

export const MOCK_TRADES = [];

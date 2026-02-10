
import React, { useState } from 'react';
import { analyzeStockChart, getMarketNews } from '../services/geminiService';

const AIAnalyzer: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [ticker, setTicker] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [news, setNews] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        setImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeChart = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const result = await analyzeStockChart(image);
      setAnalysis(result || "No analysis returned.");
    } catch (error) {
      setAnalysis("Error analyzing chart.");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckNews = async () => {
    if (!ticker) return;
    setLoading(true);
    try {
      const result = await getMarketNews(ticker);
      setNews(result);
    } catch (error) {
      setNews({ text: "Error fetching news." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">AI Trading Assistant</h2>
        <p className="text-slate-400">Analyze charts and find market catalysts with Gemini.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Chart Analysis Section */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            🖼️ Chart Analysis
          </h3>
          <p className="text-sm text-slate-400">Upload a chart screenshot to detect patterns.</p>
          <div className="border-2 border-dashed border-slate-700 rounded-xl p-4 text-center hover:border-emerald-500 transition-colors">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload}
              className="hidden" 
              id="chart-upload"
            />
            <label htmlFor="chart-upload" className="cursor-pointer block">
              {image ? (
                <img src={`data:image/jpeg;base64,${image}`} className="max-h-48 mx-auto rounded-lg mb-2" />
              ) : (
                <div className="py-8">
                  <p className="text-slate-500">Click to upload chart</p>
                </div>
              )}
            </label>
          </div>
          <button 
            disabled={!image || loading}
            onClick={handleAnalyzeChart}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 py-3 rounded-lg font-bold transition-all"
          >
            {loading ? 'Analyzing...' : 'Analyze Pattern'}
          </button>
        </div>

        {/* News Search Section */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            🔍 Catalyst Search
          </h3>
          <p className="text-sm text-slate-400">Check for latest news or sentiment for a ticker.</p>
          <input 
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Enter ticker (e.g. TLKM)"
            value={ticker}
            onChange={e => setTicker(e.target.value.toUpperCase())}
          />
          <button 
            disabled={!ticker || loading}
            onClick={handleCheckNews}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 py-3 rounded-lg font-bold transition-all"
          >
            {loading ? 'Searching...' : 'Get Latest News'}
          </button>
        </div>
      </div>

      {/* Results Rendering */}
      {(analysis || news) && (
        <div className="space-y-6">
          {analysis && (
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 animate-in fade-in duration-500">
              <h4 className="font-bold text-blue-400 mb-2">Technical Analysis Result:</h4>
              <div className="text-slate-300 whitespace-pre-wrap text-sm leading-relaxed">
                {analysis}
              </div>
            </div>
          )}
          {news && (
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 animate-in fade-in duration-500">
              <h4 className="font-bold text-emerald-400 mb-2">Market News & Catalyst:</h4>
              <div className="text-slate-300 whitespace-pre-wrap text-sm leading-relaxed mb-4">
                {news.text}
              </div>
              {news.sources?.length > 0 && (
                <div className="border-t border-slate-800 pt-4">
                  <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Sources:</h5>
                  <div className="flex flex-wrap gap-2">
                    {news.sources.map((chunk: any, i: number) => (
                      chunk.web && (
                        <a key={i} href={chunk.web.uri} target="_blank" className="text-[10px] bg-slate-800 px-2 py-1 rounded hover:bg-slate-700 text-blue-400 truncate max-w-xs">
                          {chunk.web.title || chunk.web.uri}
                        </a>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIAnalyzer;

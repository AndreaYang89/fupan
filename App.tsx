import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { TradeInput, AnalysisResponse, TradeHistoryItem } from './types';
import { analyzeTrade } from './services/geminiService';
import InputForm from './components/InputForm';
import AnalysisResult from './components/AnalysisResult';
import HistorySidebar from './components/HistorySidebar';
import { LineChart, Briefcase, LayoutDashboard } from 'lucide-react';

const App: React.FC = () => {
  const [history, setHistory] = useState<TradeHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<TradeHistoryItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('tradeMindHistory');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save history to local storage when it changes
  useEffect(() => {
    localStorage.setItem('tradeMindHistory', JSON.stringify(history));
  }, [history]);

  const handleAnalyze = async (input: TradeInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeTrade(input);
      
      const newItem: TradeHistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        input: input,
        analysis: result,
      };

      setHistory((prev) => [newItem, ...prev]);
      setCurrentAnalysis(newItem);
    } catch (err) {
      setError("Failed to analyze trade. Please check your API Key or try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-emerald-500/30">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-900/50">
              <LineChart className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">TradeMind CIO</h1>
              <p className="text-xs text-slate-400 font-mono tracking-wider">QUANTITATIVE COACH</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-500 font-mono">
             <span>V 1.0.2</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        
        {/* Left Sidebar (History) */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Trade Journal
            </h3>
            <HistorySidebar 
              history={history} 
              onSelect={(item) => setCurrentAnalysis(item)} 
            />
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Input Section */}
          <div className="bg-slate-800/30 p-1 rounded-xl">
             <InputForm onSubmit={handleAnalyze} isLoading={isLoading} />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/50 rounded-lg text-rose-400 text-sm">
              {error}
            </div>
          )}

          {/* Analysis Display */}
          {currentAnalysis ? (
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                 <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <LayoutDashboard className="w-6 h-6 text-emerald-500" />
                    ANALYSIS REPORT: <span className="font-mono text-emerald-400">{currentAnalysis.input.ticker}</span>
                 </h2>
                 <span className="text-slate-500 text-sm font-mono">
                   {new Date(currentAnalysis.timestamp).toLocaleString()}
                 </span>
               </div>
               <AnalysisResult analysis={currentAnalysis.analysis} />
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-xl">
              <LineChart className="w-12 h-12 mb-4 opacity-50" />
              <p className="font-mono text-sm">Waiting for trade data input...</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error("Could not find root element");
const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
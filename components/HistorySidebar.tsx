import React from 'react';
import { TradeHistoryItem, MatrixType } from '../types';
import { Clock, ChevronRight } from 'lucide-react';

interface HistorySidebarProps {
  history: TradeHistoryItem[];
  onSelect: (item: TradeHistoryItem) => void;
}

const HistorySidebar: React.FC<HistorySidebarProps> = ({ history, onSelect }) => {
  if (history.length === 0) {
    return (
      <div className="text-slate-500 text-sm text-center py-10 italic">
        No trades logged yet.
      </div>
    );
  }

  const getBadgeColor = (code: MatrixType) => {
    switch (code) {
      case MatrixType.A: return 'text-emerald-400 bg-emerald-400/10';
      case MatrixType.B: return 'text-blue-400 bg-blue-400/10';
      case MatrixType.C: return 'text-rose-400 bg-rose-400/10';
      case MatrixType.D: return 'text-amber-400 bg-amber-400/10';
    }
  };

  return (
    <div className="space-y-3">
      {history.map((item) => (
        <div 
          key={item.id}
          onClick={() => onSelect(item)}
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-3 rounded-lg cursor-pointer transition-colors group"
        >
          <div className="flex justify-between items-start mb-1">
            <span className="font-mono font-bold text-slate-200">{item.input.ticker}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${getBadgeColor(item.analysis.categorization.matrixCode)}`}>
              {item.analysis.categorization.matrixCode}
            </span>
          </div>
          <div className="flex justify-between items-end">
             <div className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date(item.timestamp).toLocaleDateString()}
             </div>
             <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistorySidebar;
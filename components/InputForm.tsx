import React, { useState } from 'react';
import { TradeInput } from '../types';
import { Send, Loader2 } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: TradeInput) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<TradeInput>({
    ticker: '',
    action: '',
    price: '',
    quantity: '',
    rationale: '',
    result: '',
    reflection: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
      <h2 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
        <span className="text-emerald-400">INPUT</span> // 交易录入
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">TICKER (标的)</label>
          <input
            type="text"
            name="ticker"
            required
            placeholder="e.g. NVDA"
            value={formData.ticker}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 focus:border-emerald-500 focus:outline-none font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">ACTION (操作)</label>
          <input
            type="text"
            name="action"
            required
            placeholder="e.g. Buy / Sell"
            value={formData.action}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">PRICE (价格)</label>
          <input
            type="text"
            name="price"
            placeholder="e.g. 120.50"
            value={formData.price}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 focus:border-emerald-500 focus:outline-none font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">QUANTITY (数量)</label>
          <input
            type="text"
            name="quantity"
            placeholder="e.g. 100"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 focus:border-emerald-500 focus:outline-none font-mono"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-mono text-slate-400 mb-1">RATIONALE (交易逻辑/理由)</label>
        <textarea
          name="rationale"
          required
          rows={3}
          placeholder="为什么开这一单？技术面？基本面？消息？"
          value={formData.rationale}
          onChange={handleChange}
          className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 focus:border-emerald-500 focus:outline-none text-sm"
        />
      </div>

      <div className="mb-4">
        <label className="block text-xs font-mono text-slate-400 mb-1">RESULT (结果/现状)</label>
        <textarea
          name="result"
          required
          rows={2}
          placeholder="浮盈10%？已止损？"
          value={formData.result}
          onChange={handleChange}
          className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 focus:border-emerald-500 focus:outline-none text-sm"
        />
      </div>

      <div className="mb-6">
        <label className="block text-xs font-mono text-slate-400 mb-1">REFLECTION (自我反思/心理)</label>
        <textarea
          name="reflection"
          required
          rows={2}
          placeholder="当时心情如何？是否害怕？是否贪婪？"
          value={formData.reflection}
          onChange={handleChange}
          className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 focus:border-emerald-500 focus:outline-none text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3 rounded font-bold tracking-wider flex items-center justify-center gap-2 transition-all
          ${isLoading 
            ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
            : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/50'
          }`}
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin w-5 h-5" />
            ANALYZING...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            SUBMIT FOR REVIEW
          </>
        )}
      </button>
    </form>
  );
};

export default InputForm;
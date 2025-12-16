import React from 'react';
import { AnalysisResponse, MatrixType } from '../types';
import { 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  BrainCircuit, 
  Target, 
  ShieldAlert, 
  TrendingUp,
  Activity
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AnalysisResultProps {
  analysis: AnalysisResponse;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis }) => {
  const getMatrixColor = (code: MatrixType) => {
    switch (code) {
      case MatrixType.A: return 'bg-emerald-500/10 border-emerald-500 text-emerald-400';
      case MatrixType.B: return 'bg-blue-500/10 border-blue-500 text-blue-400';
      case MatrixType.C: return 'bg-rose-500/10 border-rose-500 text-rose-400'; // Dangerous luck
      case MatrixType.D: return 'bg-amber-500/10 border-amber-500 text-amber-400';
      default: return 'bg-slate-800 border-slate-700';
    }
  };

  const getMatrixTitle = (code: MatrixType) => {
    switch (code) {
      case MatrixType.A: return '好交易·好结果 (Alpha)';
      case MatrixType.B: return '好交易·坏结果 (Variance)';
      case MatrixType.C: return '坏交易·好结果 (Toxic Luck)';
      case MatrixType.D: return '坏交易·坏结果 (Tuition)';
    }
  };

  const scoreData = [
    { name: 'Logic', score: analysis.scoring.logic, full: 10 },
    { name: 'Execution', score: analysis.scoring.execution, full: 10 },
    { name: 'Risk', score: analysis.scoring.risk, full: 10 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* 1. Categorization Matrix Header */}
      <div className={`p-6 rounded-xl border-l-4 shadow-lg ${getMatrixColor(analysis.categorization.matrixCode)} bg-slate-800`}>
        <div className="flex justify-between items-start">
          <div>
            <div className="text-xs font-mono opacity-75 mb-1">CLASSIFICATION</div>
            <h2 className="text-3xl font-bold mb-2">{analysis.categorization.matrixCode}</h2>
            <h3 className="text-xl font-semibold flex items-center gap-2">
              {getMatrixTitle(analysis.categorization.matrixCode)}
            </h3>
            <p className="mt-2 text-sm opacity-90">{analysis.categorization.matrixDescription}</p>
          </div>
          <div className="text-right">
             <div className="text-xs font-mono opacity-75 mb-1">TOTAL SCORE</div>
             <div className="text-4xl font-bold font-mono tracking-tighter">
                {analysis.scoring.total}
                <span className="text-lg text-slate-500">/10</span>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* 2. Scoring Visualization */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-slate-400 text-xs font-mono mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4" /> PERFORMANCE METRICS
          </h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={scoreData} margin={{ left: 0, right: 30 }}>
                <XAxis type="number" domain={[0, 10]} hide />
                <YAxis dataKey="name" type="category" width={70} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                />
                <Bar dataKey="score" barSize={20} radius={[0, 4, 4, 0]}>
                  {scoreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={
                      entry.score >= 7 ? '#10b981' : entry.score >= 5 ? '#f59e0b' : '#f43f5e'
                    } />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-500 mt-2 italic border-t border-slate-700 pt-2">
            "{analysis.scoring.summary}"
          </p>
        </div>

        {/* 3. Diagnosis */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-center">
           <h3 className="text-slate-400 text-xs font-mono mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> DIAGNOSIS
          </h3>
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase">Attribution</span>
              <p className="text-lg font-medium text-slate-200">{analysis.diagnosis.attribution}</p>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase">Counterfactual (What if?)</span>
              <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-slate-600 pl-3 mt-1">
                {analysis.diagnosis.counterfactual}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Psychology & Action Plan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
           <h3 className="text-slate-400 text-xs font-mono mb-4 flex items-center gap-2">
            <BrainCircuit className="w-4 h-4" /> PSYCHOLOGY PROFILE
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {analysis.psychology}
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-emerald-500/30">
           <h3 className="text-emerald-400 text-xs font-mono mb-4 flex items-center gap-2">
            <Target className="w-4 h-4" /> ACTION PLAN
          </h3>
          <ul className="space-y-3">
            {analysis.actionPlan.map((action, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-slate-200 text-sm">{action}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Warning if C-Type */}
      {analysis.categorization.matrixCode === MatrixType.C && (
        <div className="bg-rose-900/20 border border-rose-500/50 p-4 rounded-lg flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-rose-500 shrink-0" />
          <div>
            <h4 className="text-rose-400 font-bold text-sm">CRITICAL WARNING</h4>
            <p className="text-rose-200/80 text-xs mt-1">
              Making money on bad habits is the fastest way to blow up your account later. This win is toxic. Reinforce your rules immediately.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisResult;
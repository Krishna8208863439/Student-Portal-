import React from 'react';
import { Download } from 'lucide-react';

export const AccountantDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-mono">
            Bursar & Accounting Operations
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">Institutional Financial Ledger</h2>
          <p className="text-xs text-slate-400">David Miller – Chief Finance Officer</p>
        </div>

        <button className="flex items-center space-x-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition">
          <Download className="w-4 h-4" />
          <span>Export Audit PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400">Total Semester Collections</span>
          <p className="text-2xl font-extrabold text-emerald-400">$12,450,000</p>
          <span className="text-[10px] text-emerald-400">98.2% Collection Rate</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400">Scholarships Disbursed</span>
          <p className="text-2xl font-extrabold text-indigo-400">$1,200,000</p>
          <span className="text-[10px] text-slate-400">Merit & Dean Fellowships</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400">Pending Installments</span>
          <p className="text-2xl font-extrabold text-amber-400">$225,000</p>
          <span className="text-[10px] text-amber-400">Due Aug 15</span>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { 
  Heart, CheckCircle2, MessageSquare, CreditCard, Sparkles, AlertCircle
} from 'lucide-react';
import { processFeePayment } from '../../services/api';

export const ParentDashboard: React.FC = () => {
  const [paySuccess, setPaySuccess] = useState<string | null>(null);

  const handleQuickFeePay = async () => {
    const res = await processFeePayment(1000, 'Razorpay UPI');
    setPaySuccess(res.message);
    setTimeout(() => setPaySuccess(null), 4000);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-mono">
            Parent Oversight Portal
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">Robert Morgan (Parent of Alex Morgan)</h2>
          <p className="text-xs text-slate-400">Student ID: EDU2026-8942 | B.Sc Computer Science & AI (Sem VI)</p>
        </div>

        <button 
          onClick={handleQuickFeePay}
          className="flex items-center space-x-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-emerald-600/30"
        >
          <CreditCard className="w-4 h-4" />
          <span>Pay Semester Fee</span>
        </button>
      </div>

      {paySuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{paySuccess}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Academic Performance</span>
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="text-2xl font-extrabold text-white">3.88 GPA</span>
          <p className="text-[11px] text-emerald-400 font-semibold">Rank #2 in CSE Batch</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Class Attendance</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-extrabold text-white">94.5%</span>
          <p className="text-[11px] text-slate-400">Above minimum threshold (75%)</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Hostel & Mess Status</span>
            <Heart className="w-4 h-4 text-rose-400" />
          </div>
          <span className="text-2xl font-extrabold text-white">Block A - 304</span>
          <p className="text-[11px] text-slate-400">Warden: Capt. Thomas Sterling</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-indigo-400" /> Direct Communication with Faculty
          </h3>

          <div className="space-y-3">
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-white">Dr. Eleanor Vance (HOD CSE)</span>
                <span className="text-[10px] text-slate-500">Yesterday</span>
              </div>
              <p className="text-xs text-slate-300">"Alex performed exceptionally in the Neural Networks mid-term project."</p>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-cyan-400" /> Recent Campus Notices for Parents
          </h3>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
              <p className="font-bold text-white">Parent-Teacher Council Annual Meet</p>
              <p className="text-[11px] text-slate-400 mt-1">Scheduled for August 12, 2026. Virtual Zoom/Meet link will be emailed.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

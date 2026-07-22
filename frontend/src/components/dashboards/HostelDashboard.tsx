import React from 'react';
import { Home, Wrench } from 'lucide-react';

export const HostelDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full text-xs font-mono">
            Hostel & Visitor Management Hub
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">Phoenix Heights Hostel Control Desk</h2>
          <p className="text-xs text-slate-400">Capt. Thomas Sterling – Senior Warden</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Home className="w-4 h-4 text-indigo-400" /> Student Leave Approvals
          </h3>

          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-bold text-white">Alex Morgan (Block A - 304)</span>
              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded">Approved</span>
            </div>
            <p className="text-xs text-slate-300">Reason: AI Conference Presentation in San Francisco</p>
            <p className="text-[10px] text-slate-500">Dates: Aug 01, 2026 to Aug 04, 2026</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Wrench className="w-4 h-4 text-cyan-400" /> Maintenance Tickets
          </h3>

          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-bold text-white">Room A-304 AC Sensor Calibration</span>
              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded">Resolved</span>
            </div>
            <p className="text-xs text-slate-400 font-mono">Ticket ID: #tck_1 | Reported July 15</p>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { 
  Cpu, Activity, Lock
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [geminiKey, setGeminiKey] = useState('AIzaSyD-edusphere-prod-key-99214');
  const [modelStatus] = useState('Active (Latency: 140ms)');

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-mono">
            Superadmin Institutional OS Control
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">EduSphere Central Control Center</h2>
          <p className="text-xs text-slate-400">Manage institution nodes, AI model deployment, and role permissions</p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/30">
          <Activity className="w-4 h-4" />
          <span>All Nodes Health 99.99%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400">Total Enrolled Students</span>
          <p className="text-2xl font-extrabold text-white">4,850</p>
          <span className="text-[10px] text-emerald-400">Active this semester</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400">Faculty & Staff</span>
          <p className="text-2xl font-extrabold text-white">280</p>
          <span className="text-[10px] text-slate-400">across 12 departments</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400">AI Model Requests / Day</span>
          <p className="text-2xl font-extrabold text-cyan-400">42,800</p>
          <span className="text-[10px] text-cyan-400">Voice Tutor & Proctoring</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400">Blockchain Certificates</span>
          <p className="text-2xl font-extrabold text-indigo-400">1,240</p>
          <span className="text-[10px] text-indigo-400">Minter active on Polygon</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-400" /> AI LLM & Vision Model Config
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Google Gemini API Key (Production Endpoint)</label>
              <input 
                type="password"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex justify-between items-center text-xs text-slate-300 pt-2 border-t border-slate-800">
              <span>Status: <b className="text-emerald-400">{modelStatus}</b></span>
              <button className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold">
                Test Connection
              </button>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-400" /> Security Audit Log
          </h3>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
              <span>Admin login from 192.168.1.42</span>
              <span className="text-[10px] text-slate-500">10:04 AM</span>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
              <span>Blockchain hash #0x8f3c minted for Alex Morgan</span>
              <span className="text-[10px] text-slate-500">09:12 AM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

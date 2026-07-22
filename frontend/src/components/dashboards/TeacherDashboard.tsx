import React, { useState } from 'react';
import { 
  Users, AlertTriangle, ShieldCheck, Plus, FileText
} from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'classes' | 'proctoring' | 'grading'>('classes');

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-mono">
            Faculty Portal & AI Class Hub
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">Dr. Eleanor Vance – Professor & HOD</h2>
          <p className="text-xs text-slate-400">Department of Computer Science & Engineering</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-indigo-600/30">
          <Plus className="w-4 h-4" />
          <span>New Course Assignment</span>
        </button>
      </div>

      <div className="flex space-x-3 border-b border-slate-800 pb-3">
        {[
          { id: 'classes', label: 'My Managed Classes', icon: Users },
          { id: 'proctoring', label: 'Live AI Exam Proctor Monitor', icon: ShieldCheck },
          { id: 'grading', label: 'AI Auto-Grading Desk', icon: FileText },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === t.id ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'classes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">CS301</span>
                <h3 className="text-base font-bold text-white mt-1">Artificial Intelligence & Neural Networks</h3>
              </div>
              <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">142 Enrolled</span>
            </div>
            <p className="text-xs text-slate-400">Schedule: Mon, Wed 10:00 AM - 11:30 AM | Lab 4B</p>
            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-400">Avg Attendance: <b className="text-white">93.3%</b></span>
              <button className="text-indigo-400 font-semibold hover:underline">Manage Syllabus & Quiz →</button>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">CS305</span>
                <h3 className="text-base font-bold text-white mt-1">Distributed Systems & Cloud Architecture</h3>
              </div>
              <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">118 Enrolled</span>
            </div>
            <p className="text-xs text-slate-400">Schedule: Tue, Thu 02:00 PM - 03:30 PM | Auditorium 2</p>
            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-400">Avg Attendance: <b className="text-white">100.0%</b></span>
              <button className="text-indigo-400 font-semibold hover:underline">Manage Syllabus & Quiz →</button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'proctoring' && (
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" /> Active AI Proctor Monitor – CS301 Midterm Exam
            </h3>
            <span className="px-2.5 py-1 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full animate-pulse">
              ● Live 142 Video Feeds
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-900 rounded-xl border border-emerald-500/30 space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Student: Alex Morgan</span>
                <span className="text-emerald-400 font-bold">Risk: 0%</span>
              </div>
              <div className="h-32 bg-slate-950 rounded-lg flex items-center justify-center border border-slate-800 relative">
                <span className="text-xs text-slate-500 font-mono">Camera Feed Verified ✓</span>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] rounded">Gaze Locked</span>
              </div>
            </div>

            <div className="p-4 bg-slate-900 rounded-xl border border-amber-500/40 space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Student: Jordan Lee</span>
                <span className="text-amber-400 font-bold">Risk: 35%</span>
              </div>
              <div className="h-32 bg-slate-950 rounded-lg flex items-center justify-center border border-amber-500/30 relative">
                <span className="text-xs text-amber-400 font-mono flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Gaze Off-Screen
                </span>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-amber-500/20 text-amber-400 text-[10px] rounded">Warning Logged</span>
              </div>
            </div>

            <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Student: Samantha Ray</span>
                <span className="text-emerald-400 font-bold">Risk: 0%</span>
              </div>
              <div className="h-32 bg-slate-950 rounded-lg flex items-center justify-center border border-slate-800 relative">
                <span className="text-xs text-slate-500 font-mono">Camera Feed Verified ✓</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'grading' && (
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white">AI Rubric & Plagiarism Evaluation Desk</h3>
          <div className="space-y-3">
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center">
              <div>
                <h4 className="text-xs font-bold text-white">Transformer Self-Attention PyTorch Layer (Alex Morgan)</h4>
                <p className="text-[11px] text-slate-400">Submitted: July 20, 2026 | Plagiarism Score: <b className="text-emerald-400">1.2% (Original)</b></p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono text-indigo-400 font-bold">AI Suggested: 96 / 100</span>
                <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold">Approve Grade</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { UserRole } from '../../types';
import { 
  Sparkles, Shield, Mic, Bot, Bell, Search, ChevronDown, Check, Wifi, WifiOff
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentRole, setRole, currentUser, 
    setIsIdCardOpen, setIsVoiceTutorOpen, setIsMultiAgentOpen,
    notifications, markNotificationRead, wsConnected 
  } = useApp();

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const rolesList: { role: UserRole; label: string; desc: string }[] = [
    { role: 'student', label: 'Student View', desc: 'LMS, AI Tutor, Grades & ID Card' },
    { role: 'teacher', label: 'Faculty / Teacher', desc: 'Class Control, Proctoring & Grading' },
    { role: 'parent', label: 'Parent Portal', desc: 'Child Analytics & Fee Payments' },
    { role: 'admin', label: 'Administrator', desc: 'Campus Controls & AI Models' },
    { role: 'librarian', label: 'Librarian Desk', desc: 'Book Reservations & e-Books' },
    { role: 'placement_officer', label: 'Placement Officer', desc: 'Job Postings & AI Resumes' },
    { role: 'hostel_warden', label: 'Hostel Warden', desc: 'Rooms, Leaves & Maintenance' },
    { role: 'accountant', label: 'Accountant', desc: 'Fees Ledger & Financial Reports' }
  ];

  const unreadNotifs = notifications.filter(n => !n.read);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800 px-6 py-3.5 flex items-center justify-between shadow-xl">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-cyan-300 bg-clip-text text-transparent">
              EduSphere AI
            </h1>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400">Enterprise Campus OS</span>
              {wsConnected ? (
                <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
                  <Wifi className="w-3 h-3" /> Live
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] text-amber-400 font-mono">
                  <WifiOff className="w-3 h-3" /> Syncing
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-2 bg-slate-900/80 border border-slate-800 rounded-xl px-3.5 py-1.5 w-64 focus-within:border-indigo-500/60 transition">
          <Search className="w-4 h-4 text-slate-500" />
          <input 
            type="text"
            placeholder="Search courses, exams, books..."
            className="bg-transparent border-none outline-none text-xs text-slate-200 placeholder-slate-500 w-full"
          />
        </div>
      </div>

      <div className="hidden lg:flex items-center space-x-3">
        <button
          onClick={() => setIsIdCardOpen(true)}
          className="flex items-center space-x-2 px-3.5 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-xs font-semibold text-indigo-300 transition glow-indigo"
        >
          <Shield className="w-4 h-4 text-indigo-400" />
          <span>Digital ID Wallet</span>
        </button>

        <button
          onClick={() => setIsVoiceTutorOpen(true)}
          className="flex items-center space-x-2 px-3.5 py-2 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/30 transition transform hover:scale-105"
        >
          <Mic className="w-4 h-4" />
          <span>AI Voice Tutor</span>
        </button>

        <button
          onClick={() => setIsMultiAgentOpen(true)}
          className="flex items-center space-x-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-semibold text-slate-200 transition"
        >
          <Bot className="w-4 h-4 text-cyan-400" />
          <span>Multi-Agent Hub</span>
        </button>
      </div>

      <div className="flex items-center space-x-3">
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            className="relative p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 transition"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifs.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadNotifs.length}
              </span>
            )}
          </button>

          {notifDropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <h4 className="text-xs font-bold text-white">Notifications</h4>
                <span className="text-[10px] text-slate-400">{unreadNotifs.length} unread</span>
              </div>
              <div className="space-y-2 mt-3 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                      n.read ? 'bg-slate-950/40 border-slate-800/40 text-slate-400' : 'bg-indigo-950/30 border-indigo-500/30 text-slate-200'
                    }`}
                  >
                    <p className="font-semibold text-white">{n.title}</p>
                    <p className="text-[11px] mt-0.5">{n.message}</p>
                    <span className="text-[9px] text-slate-500 mt-1 block">{n.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
            className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 border border-indigo-500/30 rounded-xl px-3 py-1.5 text-xs text-white transition"
          >
            <img src={currentUser.avatar} alt="User Avatar" className="w-6 h-6 rounded-lg object-cover" />
            <div className="text-left hidden sm:block">
              <p className="font-bold text-[11px] leading-tight text-white">{currentUser.name}</p>
              <p className="text-[9px] text-indigo-400 font-mono capitalize">{currentRole.replace('_', ' ')}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {roleDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 z-50">
              <div className="px-3 py-2 border-b border-slate-800">
                <p className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">Switch View Role</p>
              </div>
              <div className="space-y-1 mt-1 max-h-72 overflow-y-auto">
                {rolesList.map((r) => (
                  <button
                    key={r.role}
                    onClick={() => {
                      setRole(r.role);
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition ${
                      currentRole === r.role ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold">{r.label}</p>
                      <p className="text-[10px] opacity-70">{r.desc}</p>
                    </div>
                    {currentRole === r.role && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

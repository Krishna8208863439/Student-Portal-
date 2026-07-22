import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  GraduationCap, Calendar, Clock, BookOpen, AlertCircle, 
  TrendingUp, Sparkles, CheckCircle2, QrCode, PlayCircle
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export const StudentDashboard: React.FC = () => {
  const { currentUser, setActiveTab, setIsIdCardOpen, setIsVoiceTutorOpen } = useApp();

  const gpaHistory = [
    { sem: 'Sem 1', gpa: 3.70 },
    { sem: 'Sem 2', gpa: 3.78 },
    { sem: 'Sem 3', gpa: 3.82 },
    { sem: 'Sem 4', gpa: 3.85 },
    { sem: 'Sem 5', gpa: 3.88 },
    { sem: 'Sem 6', gpa: 3.88 },
  ];

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 border border-indigo-500/30 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EduSphere AI Academic Intelligence Engine</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              Welcome back, {currentUser.name}! 👋
            </h2>
            <p className="text-xs md:text-sm text-slate-300 max-w-xl">
              Your semester progress is tracking at <span className="text-emerald-400 font-bold">Top 5%</span>. You have 2 upcoming assignments and 1 proctored exam this week.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => setIsIdCardOpen(true)}
              className="flex items-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 transition"
            >
              <QrCode className="w-4 h-4" />
              <span>Smart ID Pass</span>
            </button>

            <button 
              onClick={() => setIsVoiceTutorOpen(true)}
              className="flex items-center space-x-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Launch Voice Tutor</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-xs">
            <span className="font-semibold">Current CGPA</span>
            <GraduationCap className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-white">{currentUser.cgpa || 3.82}</span>
            <span className="text-xs text-slate-400">/ 4.00</span>
          </div>
          <div className="flex items-center space-x-1 text-[11px] text-emerald-400 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+0.06 vs last semester</span>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-xs">
            <span className="font-semibold">Overall Attendance</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-white">{currentUser.attendanceRate || 94.5}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${currentUser.attendanceRate || 94.5}%` }} />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-xs">
            <span className="font-semibold">Enrolled Courses</span>
            <BookOpen className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-white">4</span>
            <span className="text-xs text-slate-400">Courses (15 Credits)</span>
          </div>
          <p className="text-[11px] text-slate-400">Semester VI CSE Major</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-xs">
            <span className="font-semibold">Institutional Fee</span>
            <AlertCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-emerald-400">Paid ($0 Due)</span>
          </div>
          <p className="text-[11px] text-slate-400">Receipt #tx_99812 cleared</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white">Academic GPA Growth Trajectory</h3>
              <p className="text-xs text-slate-400">Semester-wise Grade Point Trend</p>
            </div>
            <span className="px-2.5 py-1 text-[11px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-lg">
              Dean's Honor List
            </span>
          </div>

          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={gpaHistory}>
                <defs>
                  <linearGradient id="gpaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="sem" stroke="#64748b" fontSize={11} />
                <YAxis domain={[3.0, 4.0]} stroke="#64748b" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="gpa" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#gpaGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" /> Today's Classes
            </h3>
            <span className="text-xs text-slate-400">July 22, 2026</span>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-slate-900/80 rounded-xl border-l-4 border-indigo-500 flex items-start justify-between">
              <div>
                <h4 className="text-xs font-bold text-white">CS301 AI & Neural Networks</h4>
                <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3" /> 10:00 AM - 11:30 AM | Lab 4B
                </p>
                <span className="inline-block mt-2 px-2 py-0.5 text-[10px] bg-emerald-500/10 text-emerald-400 rounded">Completed (Marked Present)</span>
              </div>
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border-l-4 border-cyan-500 flex items-start justify-between">
              <div>
                <h4 className="text-xs font-bold text-white">CS305 Distributed Systems</h4>
                <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3" /> 02:00 PM - 03:30 PM | Auditorium 2
                </p>
                <button 
                  onClick={() => setActiveTab('lms')}
                  className="mt-2 text-[10px] font-bold text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <PlayCircle className="w-3 h-3" /> Join Virtual Lecture
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

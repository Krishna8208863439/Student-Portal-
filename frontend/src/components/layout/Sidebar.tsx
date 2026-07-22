import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, BookOpen, Sparkles, CheckCircle2, Award, 
  CreditCard, Library, Briefcase, Home, Box, Cpu, MessageSquare, ShieldAlert
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, currentRole } = useApp();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'lms', label: 'LMS & Coding Lab', icon: BookOpen },
    { id: 'attendance', label: 'Smart Attendance', icon: CheckCircle2 },
    { id: 'exams', label: 'Exams & Proctoring', icon: ShieldAlert },
    { id: 'blockchain', label: 'Blockchain Degrees', icon: Award },
    { id: 'fees', label: 'Fee Management', icon: CreditCard },
    { id: 'library', label: 'Library & e-Books', icon: Library },
    { id: 'placement', label: 'Placements & Resume AI', icon: Briefcase },
    { id: 'hostel', label: 'Hostel Management', icon: Home },
    { id: 'arvr', label: 'AR/VR Virtual Classroom', icon: Box },
    { id: 'iot', label: 'IoT Smart Campus', icon: Cpu },
    { id: 'chat', label: 'Campus Chat & Notices', icon: MessageSquare },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-slate-800 hidden md:flex flex-col justify-between p-4 min-h-[calc(100vh-65px)] select-none">
      {/* Primary Navigation Menu */}
      <div className="space-y-1.5">
        <div className="px-3 py-2">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Main Hub</p>
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Footer / Institutional Banner */}
      <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-2xl">
        <div className="flex items-center space-x-2 text-[11px] font-bold text-indigo-400 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>EduSphere Core v3.4</span>
        </div>
        <p className="text-[10px] text-slate-400 leading-tight">
          Active Role: <span className="text-white capitalize">{currentRole.replace('_', ' ')}</span>
        </p>
      </div>
    </aside>
  );
};

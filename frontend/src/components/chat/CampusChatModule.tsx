import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquare, Send, Bell } from 'lucide-react';

export const CampusChatModule: React.FC = () => {
  const { chatMessages, sendChatMessage, currentUser, wsConnected } = useApp();
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendChatMessage(inputText);
    setInputText('');
  };

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-mono">
            WebSocket Real-time Network
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">Campus Community & Official Channel</h2>
          <p className="text-xs text-slate-400">Direct real-time messaging between students, faculty, and administrative departments</p>
        </div>

        <span className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border ${wsConnected ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border-amber-500/30'}`}>
          {wsConnected ? '● WebSocket Online' : '○ Standby Local Sync'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col h-[500px] justify-between">
          <div className="pb-3 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-xs font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-400" /> CS301 Department Group Chat
            </h3>
            <span className="text-[10px] text-slate-400">Active Members: 142</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 py-4 pr-1">
            {chatMessages.map((msg) => {
              const isMe = msg.sender === currentUser.name;
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-md p-3.5 rounded-2xl text-xs space-y-1 ${
                    isMe 
                      ? 'bg-indigo-600 text-white rounded-br-none' 
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}>
                    <div className="flex justify-between items-center space-x-4 text-[10px] opacity-80 mb-1">
                      <span className="font-bold">{msg.sender}</span>
                      <span>{msg.timestamp}</span>
                    </div>
                    <p>{msg.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center space-x-2">
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type message to group..."
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-indigo-500"
            />
            <button 
              onClick={handleSend}
              disabled={!inputText.trim()}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl disabled:opacity-50 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-xs font-bold text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-cyan-400" /> Official Campus Announcements
          </h3>

          <div className="space-y-3">
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-indigo-400 font-mono">Academic Affairs</span>
              <h4 className="text-xs font-bold text-white">Semester VI Final Examination Timetable</h4>
              <p className="text-[11px] text-slate-400">Exam schedule is published. Proctored sessions start July 25.</p>
            </div>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-emerald-400 font-mono">Placement Cell</span>
              <h4 className="text-xs font-bold text-white">Google Cloud AI Drive Registration</h4>
              <p className="text-[11px] text-slate-400">Eligible students CGPA &gt; 3.5 submit verified resume.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

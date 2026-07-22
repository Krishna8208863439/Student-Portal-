import React, { useState } from 'react';
import { Cpu, Thermometer, Wind, Users, Zap, Power, Sun } from 'lucide-react';

export const IotCampusModule: React.FC = () => {
  const [temp, setTemp] = useState(21.5);
  const [lightsOn, setLightsOn] = useState(true);
  const [projectorOn, setProjectorOn] = useState(true);

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-mono">
            IoT Sensor Grid & Energy Management
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">IoT Smart Campus & Classroom Automation</h2>
          <p className="text-xs text-slate-400">Live environmental telemetry and remote facility controls</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Room Temp</span>
            <Thermometer className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="text-2xl font-extrabold text-white">{temp.toFixed(1)}°C</span>
          <p className="text-[11px] text-emerald-400">Optimal Climate</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Air Quality index</span>
            <Wind className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-extrabold text-white">AQI 24</span>
          <p className="text-[11px] text-emerald-400">Excellent (Filtered)</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Occupancy Live</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="text-2xl font-extrabold text-white">34 Students</span>
          <p className="text-[11px] text-slate-400">Smart Classroom 4B</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Energy Usage</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-2xl font-extrabold text-white">4.2 kW/h</span>
          <p className="text-[11px] text-amber-400">Low Carbon Footprint</p>
        </div>
      </div>

      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Cpu className="w-4 h-4 text-indigo-400" /> Facility Hardware Automation Controls
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sun className="w-4 h-4 text-amber-400" /> Smart LED Array
              </span>
              <button 
                onClick={() => setLightsOn(!lightsOn)}
                className={`p-2 rounded-lg text-xs font-bold ${lightsOn ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                <Power className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-slate-400">Status: {lightsOn ? 'ON (80% Brightness)' : 'OFF'}</p>
          </div>

          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Power className="w-4 h-4 text-cyan-400" /> 4K Smart Projector
              </span>
              <button 
                onClick={() => setProjectorOn(!projectorOn)}
                className={`p-2 rounded-lg text-xs font-bold ${projectorOn ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                <Power className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-slate-400">Status: {projectorOn ? 'ACTIVE (HDMI Input 1)' : 'STANDBY'}</p>
          </div>

          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-white">AC Target Temperature</span>
              <span className="text-xs font-mono font-bold text-cyan-400">{temp.toFixed(1)}°C</span>
            </div>
            <input 
              type="range"
              min="16"
              max="26"
              step="0.5"
              value={temp}
              onChange={(e) => setTemp(parseFloat(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

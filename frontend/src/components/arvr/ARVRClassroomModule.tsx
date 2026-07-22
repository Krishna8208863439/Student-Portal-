import React, { useState } from 'react';
import { Box, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const ARVRClassroomModule: React.FC = () => {
  const [vrMode, setVrMode] = useState<'3d_room' | 'neural_mesh'>('3d_room');
  const [seatsOccupied] = useState(34);

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-xs font-mono">
            Spatial Computing & Immersive VR
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">AR/VR Virtual Classroom Environment</h2>
          <p className="text-xs text-slate-400">3D Spatial lecture simulation & interactive 3D neural model projections</p>
        </div>

        <div className="flex space-x-2">
          <button 
            onClick={() => setVrMode('3d_room')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${vrMode === '3d_room' ? 'bg-cyan-600 text-white' : 'bg-slate-900 text-slate-400'}`}
          >
            3D Classroom Seats
          </button>
          <button 
            onClick={() => setVrMode('neural_mesh')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${vrMode === 'neural_mesh' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'}`}
          >
            Neural Net Hologram
          </button>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="relative aspect-video bg-slate-950 rounded-2xl border border-indigo-500/30 overflow-hidden flex items-center justify-center shadow-2xl">
          <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-cyan-400 font-mono">
            <Box className="w-4 h-4" />
            <span>WebGL 3D Engine Active | Seats: {seatsOccupied} / 40</span>
          </div>

          {vrMode === '3d_room' ? (
            <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
              <div className="grid grid-cols-5 gap-6 max-w-lg w-full">
                {Array.from({ length: 15 }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.1, rotateY: 15 }}
                    className={`aspect-square rounded-xl border flex items-center justify-center text-[10px] font-mono shadow-lg cursor-pointer ${
                      idx < 12 
                        ? 'bg-indigo-600/30 border-indigo-500/50 text-indigo-200' 
                        : 'bg-slate-900/60 border-slate-800 text-slate-500'
                    }`}
                  >
                    Seat {idx + 1}
                  </motion.div>
                ))}
              </div>
              <span className="text-xs text-slate-400 mt-6">Front Blackboard & Virtual Lecturer Hologram</span>
            </div>
          ) : (
            <div className="relative flex flex-col items-center space-y-4">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                className="w-40 h-40 rounded-full border-2 border-dashed border-cyan-400/60 flex items-center justify-center relative"
              >
                <div className="w-24 h-24 rounded-full border border-indigo-500/80 animate-ping" />
                <Sparkles className="w-8 h-8 text-cyan-400 absolute" />
              </motion.div>
              <span className="text-xs font-mono text-cyan-300">3D Interactive Transformer Matrix Projection</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

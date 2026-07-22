import React, { useState } from 'react';
import { QrCode, Camera, CheckCircle2, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export const AttendanceModule: React.FC = () => {
  const [scanType, setScanType] = useState<'face' | 'qr' | 'rfid'>('face');
  const [scanning, setScanning] = useState(false);
  const [marked, setMarked] = useState<string | null>(null);

  const handleStartScan = () => {
    setScanning(true);
    setMarked(null);
    setTimeout(() => {
      setScanning(false);
      setMarked(`Attendance Marked Present for CS301 (Biometric Verified: 99.8%)`);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-mono">
            Smart Biometric & QR Attendance Infrastructure
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">Classroom Attendance Verification Desk</h2>
          <p className="text-xs text-slate-400">Scan QR, Face Biometric, or RFID badge to register instant presence</p>
        </div>

        <div className="flex space-x-2">
          <button 
            onClick={() => setScanType('face')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold ${scanType === 'face' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'}`}
          >
            Face Biometric
          </button>
          <button 
            onClick={() => setScanType('qr')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold ${scanType === 'qr' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'}`}
          >
            Dynamic QR
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col items-center justify-center space-y-4 min-h-[340px] relative overflow-hidden">
          <div className="relative w-full max-w-sm aspect-video bg-slate-950 rounded-xl border border-slate-800 flex flex-col items-center justify-center overflow-hidden">
            {scanning && (
              <motion.div
                animate={{ y: [0, 180, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-lg shadow-cyan-400/80 z-20"
              />
            )}

            {scanType === 'face' ? (
              <div className="relative flex flex-col items-center space-y-2">
                <div className={`w-28 h-28 rounded-full border-2 ${scanning ? 'border-cyan-400 animate-pulse' : 'border-slate-700'} flex items-center justify-center relative`}>
                  <Camera className="w-10 h-10 text-indigo-400" />
                  {scanning && (
                    <span className="absolute -top-1 right-2 text-[9px] font-mono text-cyan-400 bg-slate-900 px-1 rounded">
                      Matching Mesh...
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400">Position face within biometric circle</span>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-2">
                <QrCode className="w-20 h-20 text-cyan-400" />
                <span className="text-xs text-slate-400">Align classroom terminal QR</span>
              </div>
            )}
          </div>

          <button 
            onClick={handleStartScan}
            disabled={scanning}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-indigo-600/30 flex items-center space-x-2"
          >
            <RefreshCw className={`w-4 h-4 ${scanning ? 'animate-spin' : ''}`} />
            <span>{scanning ? 'Verifying Biometrics...' : 'Start Camera Scan'}</span>
          </button>

          {marked && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 flex items-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{marked}</span>
            </motion.div>
          )}
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white">Recent Attendance Logs</h3>
          <div className="space-y-2">
            {[
              { date: '2026-07-22', subject: 'CS301 AI & Neural Networks', status: 'Present', method: 'Face Recognition', time: '10:02 AM' },
              { date: '2026-07-21', subject: 'CS305 Distributed Systems', status: 'Present', method: 'RFID Smart Badge', time: '02:00 PM' },
              { date: '2026-07-20', subject: 'MATH204 Matrix Algebra', status: 'Present', method: 'Face Recognition', time: '09:05 AM' },
            ].map((log, idx) => (
              <div key={idx} className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-white">{log.subject}</h4>
                  <p className="text-[11px] text-slate-400">{log.date} at {log.time} via {log.method}</p>
                </div>
                <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full font-semibold">
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

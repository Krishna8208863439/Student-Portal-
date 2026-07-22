import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, ShieldCheck, QrCode, Smartphone, Key, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const DigitalIdWalletModal: React.FC = () => {
  const { isIdCardOpen, setIsIdCardOpen, currentUser } = useApp();
  const [flipped, setFlipped] = useState(false);
  const [passkeyVerified, setPasskeyVerified] = useState(false);
  const [nfcScanning, setNfcScanning] = useState(false);
  const [nfcSuccess, setNfcSuccess] = useState(false);

  if (!isIdCardOpen) return null;

  const handleVerifyPasskey = async () => {
    setPasskeyVerified(true);
  };

  const handleNfcSimulate = () => {
    setNfcScanning(true);
    setTimeout(() => {
      setNfcScanning(false);
      setNfcSuccess(true);
      setTimeout(() => setNfcSuccess(false), 3000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  EduSphere Passkey Wallet
                  <span className="px-2 py-0.5 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full font-mono">WebAuthn Encrypted</span>
                </h3>
                <p className="text-xs text-slate-400">Digital Smart ID & NFC Turnstile Access Token</p>
              </div>
            </div>
            <button 
              onClick={() => setIsIdCardOpen(false)}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 flex flex-col items-center">
            <div 
              onClick={() => setFlipped(!flipped)}
              className="relative w-full h-[280px] cursor-pointer perspective-1000 select-none group"
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="w-full h-full relative preserve-3d"
              >
                <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 border border-indigo-500/40 p-6 flex flex-col justify-between shadow-2xl backface-hidden overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex justify-between items-start z-10">
                    <div>
                      <span className="text-xs font-mono tracking-widest text-indigo-300 font-bold uppercase">EDUSPHERE UNIVERSITY</span>
                      <h4 className="text-xs text-slate-400">Student Smart Identity</h4>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-lg">
                      {currentUser.studentId || 'EDU2026-8942'}
                    </span>
                  </div>

                  <div className="flex items-center space-x-5 z-10 my-2">
                    <img 
                      src={currentUser.avatar} 
                      alt={currentUser.name}
                      className="w-20 h-20 rounded-xl object-cover border-2 border-indigo-400/50 shadow-md"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-wide">{currentUser.name}</h3>
                      <p className="text-xs text-indigo-200 font-medium">{currentUser.department || 'Computer Science & Engineering'}</p>
                      <p className="text-xs text-slate-400 mt-1">Roll: <span className="font-mono text-slate-200">{currentUser.rollNo || 'CS2023-042'}</span> | Sem {currentUser.semester || 6}</p>
                      
                      <div className="mt-2 flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        <span className="text-[11px] text-emerald-300 font-medium">Valid Thru: Aug 2027</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-end border-t border-slate-700/60 pt-3 z-10">
                    <div className="flex items-center space-x-2 text-xs text-slate-400">
                      <QrCode className="w-4 h-4 text-cyan-400" />
                      <span>Dynamic Security QR</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">Click card to view details & barcode ↺</span>
                  </div>
                </div>

                <div 
                  className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-cyan-500/40 p-6 flex flex-col justify-between shadow-2xl backface-hidden overflow-hidden"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <div className="flex justify-between items-center z-10 border-b border-slate-800 pb-2">
                    <span className="text-xs text-cyan-400 font-mono">EMERGENCY & BIOMETRIC REGISTRY</span>
                    <span className="text-[10px] text-slate-400">Card Back ↺</span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-300 z-10">
                    <p><span className="text-slate-400">Guardian:</span> {currentUser.guardianName || 'Robert Morgan'}</p>
                    <p><span className="text-slate-400">Emergency Phone:</span> {currentUser.guardianContact || '+1 (555) 234-5678'}</p>
                    <p><span className="text-slate-400">Hostel Residency:</span> {currentUser.hostelRoom || 'Block A - 304'}</p>
                  </div>

                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex flex-col items-center justify-center space-y-1">
                    <div className="flex space-x-1 h-8 items-center">
                      {[12, 24, 8, 30, 16, 28, 10, 32, 14, 26, 20, 34, 18, 22, 10, 28, 14, 30].map((h, i) => (
                        <div key={i} className="w-1.5 bg-slate-200 rounded-sm" style={{ height: `${h}px` }} />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 tracking-widest">
                      *ENC-{currentUser.studentId || 'EDU2026-8942'}*
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full mt-4">
              <button 
                onClick={handleNfcSimulate}
                disabled={nfcScanning}
                className="flex items-center justify-center space-x-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/30 transition disabled:opacity-50"
              >
                <Smartphone className="w-4 h-4" />
                <span>{nfcScanning ? 'Scanning Gate...' : 'NFC Campus Tap'}</span>
              </button>

              <button 
                onClick={handleVerifyPasskey}
                className="flex items-center justify-center space-x-2 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition"
              >
                {passkeyVerified ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Passkey Active</span>
                  </>
                ) : (
                  <>
                    <Key className="w-4 h-4 text-amber-400" />
                    <span>Verify Biometric</span>
                  </>
                )}
              </button>
            </div>

            {nfcSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full mt-3 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center space-x-2 text-xs text-emerald-400"
              >
                <CheckCircle className="w-4 h-4" />
                <span>NFC Campus Gate Access Granted! Turnstile 04 Unlocked.</span>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

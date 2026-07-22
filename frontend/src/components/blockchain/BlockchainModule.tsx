import React, { useState } from 'react';
import { Award, Search, CheckCircle2 } from 'lucide-react';
import { verifyCertificateOnChain } from '../../services/api';

export const BlockchainModule: React.FC = () => {
  const [hashInput, setHashInput] = useState('0x8f3c92a11b0e5d9c7f21e84a930219c43b8112ef1904a25c1109aef823194bcd');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    setLoading(true);
    const res = await verifyCertificateOnChain(hashInput);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-mono">
            Decentralized Academic Ledger
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">Blockchain Certificate Verification Hub</h2>
          <p className="text-xs text-slate-400">Verify degree transcripts tamper-proof on EduSphere Polygon Academic Subnet</p>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 max-w-3xl mx-auto">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-400" /> Verify Academic Hash on Ledger
        </h3>

        <div className="flex space-x-2">
          <input 
            type="text"
            value={hashInput}
            onChange={(e) => setHashInput(e.target.value)}
            placeholder="Enter 64-char SHA-256 Cryptographic Hash..."
            className="flex-1 bg-slate-950 font-mono text-xs text-indigo-300 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
          />
          <button 
            onClick={handleVerify}
            disabled={loading}
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center space-x-2 shadow-lg shadow-indigo-600/30"
          >
            <Search className="w-4 h-4" />
            <span>{loading ? 'Querying Subnet...' : 'Verify Hash'}</span>
          </button>
        </div>

        {result && (
          <div className="p-5 bg-slate-950/80 rounded-xl border border-emerald-500/40 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Certificate Verified Authenticated on Chain
              </span>
              <span className="text-[10px] font-mono text-slate-400">Block #{result.blockNumber}</span>
            </div>

            <div className="space-y-1 text-xs text-slate-300">
              <p><span className="text-slate-500">Student:</span> Alex Morgan (EDU2026-8942)</p>
              <p><span className="text-slate-500">Degree:</span> Bachelor of Science in Computer Science & AI</p>
              <p><span className="text-slate-500">Network Node Confirmations:</span> 24 / 24 Peer Consensus</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

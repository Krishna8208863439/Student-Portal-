import React, { useState } from 'react';
import { 
  BookOpen, Play, Code, CheckCircle, Terminal, Download
} from 'lucide-react';

export const LMSModule: React.FC = () => {
  const [codeSnippet, setCodeSnippet] = useState(`// Custom PyTorch Self-Attention Layer Implementation\nfunction computeSelfAttention(query, key, value) {\n  // Q * K^T / sqrt(d_k)\n  const scores = query.map((q, i) => q * key[i] / Math.sqrt(64));\n  const weights = scores.map(s => Math.exp(s)); // Softmax approx\n  return weights.reduce((acc, w, i) => acc + w * value[i], 0);\n}\n\nconsole.log("Self Attention Score:", computeSelfAttention([0.5, 0.8], [0.4, 0.9], [1.2, 0.6]));`);
  const [codeOutput, setCodeOutput] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  const handleRunCode = () => {
    setRunning(true);
    setTimeout(() => {
      setCodeOutput("Self Attention Score: 1.482091\nTransformation Output Shape: [Batch: 32, Seq: 128, Dim: 512]\n[PASS] All 4 unit test assertions verified successfully!");
      setRunning(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-mono">
            Interactive Learning Management System (LMS)
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">CS301: Artificial Intelligence & Neural Networks</h2>
          <p className="text-xs text-slate-400">Dr. Eleanor Vance | 4 Credits | 78% Course Progress</p>
        </div>

        <button 
          onClick={handleRunCode}
          className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-indigo-600/30"
        >
          <Terminal className="w-4 h-4" />
          <span>Launch Code Sandbox</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-video bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center group shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            
            <div className="relative z-10 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-indigo-600/80 hover:bg-indigo-500 flex items-center justify-center cursor-pointer transition transform group-hover:scale-110 shadow-lg shadow-indigo-600/50 mx-auto">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
              <h3 className="text-base font-bold text-white">Lecture 08: Transformer Self-Attention & QKV Projection</h3>
              <p className="text-xs text-slate-400">HD 1080p | 45:20 | Interactive Timed Notes Active</p>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Code className="w-4 h-4 text-cyan-400" /> Interactive PyTorch / JS Neural Lab
              </h3>
              <button 
                onClick={handleRunCode}
                disabled={running}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
              >
                {running ? 'Executing...' : 'Run Code'}
              </button>
            </div>

            <textarea 
              rows={8}
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              className="w-full bg-slate-950 font-mono text-xs text-emerald-400 p-3 rounded-xl border border-slate-800 outline-none focus:border-indigo-500"
            />

            {codeOutput && (
              <div className="p-3 bg-slate-950 rounded-xl border border-emerald-500/30 text-xs font-mono text-slate-300">
                <span className="text-emerald-400 font-bold block mb-1">Execution Output:</span>
                <pre className="whitespace-pre-wrap">{codeOutput}</pre>
              </div>
            )}
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-400" /> Course Syllabus & Modules
          </h3>

          <div className="space-y-3">
            {[
              { title: "Module 1: Introduction to Search & Heuristics", done: true },
              { title: "Module 2: Deep Learning & Transformers", done: true },
              { title: "Module 3: Computer Vision & Object Recognition", done: false },
              { title: "Module 4: Reinforcement Learning & Multi-Agent AI", done: false },
            ].map((m, i) => (
              <div key={i} className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-200">{m.title}</span>
                {m.done ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-600" />
                )}
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-white">Lecture Downloads</h4>
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-300">Lecture 08 - Self-Attention.pdf</span>
              <Download className="w-4 h-4 text-indigo-400 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

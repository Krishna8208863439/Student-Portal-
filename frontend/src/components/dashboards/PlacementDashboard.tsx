import React, { useState } from 'react';
import { FileCheck, Sparkles, Building2 } from 'lucide-react';
import { analyzeResume } from '../../services/api';

export const PlacementDashboard: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const jobs = [
    { id: 'job_101', company: 'Google Cloud AI', role: 'Associate AI Research Engineer', package: '$145,000 / yr', deadline: 'Aug 15', applicants: 42 },
    { id: 'job_102', company: 'Microsoft Quantum Labs', role: 'Distributed Systems Intern', package: '$9,500 / mo', deadline: 'Aug 10', applicants: 68 },
  ];

  const handleAnalyzeResume = async () => {
    setLoading(true);
    const result = await analyzeResume({ resumeText, targetRole: 'AI Research Engineer' });
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-xs font-mono">
            Corporate Placements & Career AI
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">EduSphere Placement Cell</h2>
          <p className="text-xs text-slate-400">Sophia Chen – Corporate Relations & Placement Officer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-indigo-400" /> Active Corporate Recruitment Drives
          </h3>

          <div className="space-y-3">
            {jobs.map((j) => (
              <div key={j.id} className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-bold text-white">{j.role}</h4>
                    <p className="text-[11px] text-cyan-400 font-semibold">{j.company}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400">{j.package}</span>
                </div>
                <div className="flex justify-between items-center text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                  <span>Deadline: {j.deadline}</span>
                  <span className="text-indigo-300 font-semibold">{j.applicants} Applicants</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" /> AI Resume Reviewer & Keyword Analyzer
          </h3>

          <div className="space-y-3">
            <textarea 
              rows={4}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste student resume text or project experience summary here..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 outline-none focus:border-indigo-500"
            />

            <button 
              onClick={handleAnalyzeResume}
              disabled={loading}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2"
            >
              <FileCheck className="w-4 h-4" />
              <span>{loading ? 'Analyzing Keywords...' : 'Run AI Resume Audit'}</span>
            </button>

            {analysis && (
              <div className="p-4 bg-indigo-950/40 rounded-xl border border-indigo-500/30 space-y-2 text-xs">
                <div className="flex justify-between font-bold text-white">
                  <span>Resume Score: <b className="text-emerald-400">{analysis.overallScore} / 100</b></span>
                  <span className="text-cyan-400">Match Rate: {analysis.matchPercentage}%</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold">Gaps:</span>
                  <p className="text-amber-300 font-mono text-[11px]">{analysis.keywordGaps.join(', ')}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

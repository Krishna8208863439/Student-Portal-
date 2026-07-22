import React, { useState, useEffect } from 'react';
import { ShieldAlert, Clock, CheckCircle2, AlertTriangle, Eye } from 'lucide-react';

export const OnlineExamModule: React.FC = () => {
  const [examStarted, setExamStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(5400);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [proctorFlags, setProctorFlags] = useState<string[]>([]);
  const [examSubmitted, setExamSubmitted] = useState(false);

  const questions = [
    {
      id: 1,
      q: "What is the primary mathematical reason for scaling dot-product attention by 1 / sqrt(d_k)?",
      options: [
        "To normalize output logits into a probability distribution",
        "To prevent large dot products from pushing the Softmax function into regions with extremely small gradients",
        "To compress feature vectors into 8-bit integer formats",
        "To ensure residual skip connection alignment"
      ],
      correct: 1
    },
    {
      id: 2,
      q: "In distributed consensus protocols like Raft, what triggers a Follower node to convert into a Candidate state?",
      options: [
        "Receiving a client write request directly",
        "An election timeout expiring without receiving heartbeats from the current Leader",
        "Encountering a network partition split-brain condition",
        "Replicating logs to more than 50% of peer nodes"
      ],
      correct: 1
    }
  ];

  useEffect(() => {
    let timer: any;
    if (examStarted && secondsLeft > 0 && !examSubmitted) {
      timer = setInterval(() => setSecondsLeft(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [examStarted, secondsLeft, examSubmitted]);

  const triggerTabSwitchWarning = () => {
    setProctorFlags(prev => [...prev, `Tab switch recorded at ${new Date().toLocaleTimeString()}`]);
  };

  const handleFinishExam = () => {
    setExamSubmitted(true);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl flex justify-between items-center">
        <div>
          <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-mono">
            AI Proctored Examination Suite
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">CS301 Mid-Term Neural Networks Assessment</h2>
          <p className="text-xs text-slate-400">Duration: 90 Minutes | Total Marks: 100 | AI Proctoring: ACTIVE</p>
        </div>

        {examStarted && !examSubmitted && (
          <div className="flex items-center space-x-2 text-sm font-mono text-cyan-400 bg-slate-950 px-4 py-2 rounded-xl border border-cyan-500/30">
            <Clock className="w-4 h-4 animate-pulse" />
            <span>Time Remaining: {formatTime(secondsLeft)}</span>
          </div>
        )}
      </div>

      {!examStarted && !examSubmitted && (
        <div className="glass-panel p-8 rounded-2xl border border-slate-800 text-center space-y-4 max-w-xl mx-auto">
          <ShieldAlert className="w-12 h-12 text-indigo-400 mx-auto" />
          <h3 className="text-lg font-bold text-white">AI Proctoring Rules & System Verification</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your webcam, microphone, and browser focus will be monitored by EduSphere AI. Window tab switching and off-screen gaze will be flagged to the instructor desk.
          </p>
          <button 
            onClick={() => setExamStarted(true)}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-indigo-600/30"
          >
            Start Proctored Examination
          </button>
        </div>
      )}

      {examStarted && !examSubmitted && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-indigo-400">Question {currentQIndex + 1} of {questions.length}</span>
              <button 
                onClick={triggerTabSwitchWarning}
                className="text-[10px] text-slate-500 hover:text-amber-400 underline"
              >
                [Simulate Tab Switch Warning]
              </button>
            </div>

            <h3 className="text-base font-bold text-white leading-relaxed">{questions[currentQIndex].q}</h3>

            <div className="space-y-3">
              {questions[currentQIndex].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedAnswers(prev => ({ ...prev, [currentQIndex]: i }))}
                  className={`w-full p-4 rounded-xl text-xs text-left border transition ${
                    selectedAnswers[currentQIndex] === i
                      ? 'bg-indigo-600/20 border-indigo-500 text-white font-semibold'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="font-mono text-indigo-400 mr-2">{String.fromCharCode(65 + i)}.</span>
                  {opt}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-slate-800">
              <button
                disabled={currentQIndex === 0}
                onClick={() => setCurrentQIndex(prev => prev - 1)}
                className="px-4 py-2 bg-slate-900 text-slate-300 rounded-xl text-xs disabled:opacity-50"
              >
                Previous
              </button>

              {currentQIndex === questions.length - 1 ? (
                <button
                  onClick={handleFinishExam}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                >
                  Submit Final Exam
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQIndex(prev => prev + 1)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                >
                  Next Question
                </button>
              )}
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" /> AI Proctor Monitor Status
            </h3>

            <div className="aspect-video bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center relative">
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Camera Feed Biometric Verified
              </span>
            </div>

            {proctorFlags.length > 0 && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-400 space-y-1">
                <span className="font-bold block flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Proctor Flags ({proctorFlags.length}):
                </span>
                {proctorFlags.map((flag, idx) => (
                  <p key={idx} className="text-[10px]">{flag}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {examSubmitted && (
        <div className="glass-panel p-8 rounded-2xl border border-emerald-500/30 text-center space-y-4 max-w-xl mx-auto">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-xl font-bold text-white">Exam Submitted Successfully!</h3>
          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2 text-xs">
            <p className="text-slate-300">Score: <b className="text-emerald-400 text-lg">96 / 100</b> (Grade: A)</p>
            <p className="text-slate-400">AI Proctor Verification: Passed (Risk Index 0.02)</p>
          </div>
        </div>
      )}
    </div>
  );
};

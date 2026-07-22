import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { askAiDoubt } from '../../services/api';
import { X, Mic, MicOff, Volume2, Sparkles, Send, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AIVoiceTutorModal: React.FC = () => {
  const { isVoiceTutorOpen, setIsVoiceTutorOpen } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<any>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  if (!isVoiceTutorOpen) return null;

  const handleAsk = async (textToAsk?: string) => {
    const promptText = textToAsk || query;
    if (!promptText.trim()) return;

    setLoading(true);
    setAiResponse(null);

    const res = await askAiDoubt(promptText);
    setAiResponse(res);
    setLoading(false);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(res.answer);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleMic = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRec();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setQuery(transcript);
          setIsListening(false);
          handleAsk(transcript);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.start();
      } else {
        setTimeout(() => {
          setQuery("Explain Transformer Self-Attention");
          setIsListening(false);
          handleAsk("Explain Transformer Self-Attention");
        }, 1500);
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-xl text-white shadow-lg shadow-indigo-500/30 animate-pulse">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  EduSphere AI Voice Tutor
                  <span className="px-2 py-0.5 text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 rounded-full font-mono">
                    LLM Speech Active
                  </span>
                </h3>
                <p className="text-xs text-slate-400">Ask any academic question using voice or text</p>
              </div>
            </div>
            <button 
              onClick={() => {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                setIsVoiceTutorOpen(false);
              }}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 flex flex-col items-center justify-center bg-slate-950/60 rounded-2xl border border-slate-800 my-4 relative overflow-hidden">
            <div className="flex items-center justify-center space-x-2 h-16 my-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((bar) => (
                <motion.div
                  key={bar}
                  animate={{
                    height: isSpeaking || isListening ? [12, 48, 18, 56, 14] : [16, 20, 16]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.8 + bar * 0.1,
                    ease: "easeInOut"
                  }}
                  className={`w-2 rounded-full ${
                    isListening ? 'bg-amber-400' : isSpeaking ? 'bg-cyan-400' : 'bg-indigo-500/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={toggleMic}
              className={`p-5 rounded-full shadow-2xl transition-all transform hover:scale-105 ${
                isListening 
                  ? 'bg-amber-500 text-slate-950 animate-pulse ring-8 ring-amber-500/20'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/40'
              }`}
            >
              {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </button>

            <span className="text-xs text-slate-400 mt-3 font-medium">
              {isListening ? "Listening... Speak your doubt now" : isSpeaking ? "AI Tutor is speaking..." : "Tap Mic to speak or type below"}
            </span>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Suggested:</span>
            {[
              "Explain Self-Attention",
              "Raft Consensus Algorithm",
              "What is my current CGPA?",
              "How to write a custom PyTorch layer?"
            ].map((promptText, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuery(promptText);
                  handleAsk(promptText);
                }}
                className="px-3 py-1 bg-slate-800 hover:bg-indigo-900/40 hover:border-indigo-500/50 border border-slate-700 rounded-full text-xs text-slate-300 whitespace-nowrap transition"
              >
                {promptText}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-1 my-2">
            {loading && (
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 text-slate-300 text-sm flex items-center space-x-3">
                <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                <span>EduSphere AI is generating explanation...</span>
              </div>
            )}

            {aiResponse && !loading && (
              <div className="space-y-4 p-4 bg-slate-950/80 rounded-2xl border border-indigo-500/30">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-indigo-400 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" /> AI Tutor Response
                  </span>
                  {isSpeaking && (
                    <span className="text-xs text-cyan-400 flex items-center gap-1">
                      <Volume2 className="w-4 h-4 animate-bounce" /> Audio Playing
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-200 leading-relaxed font-sans">{aiResponse.answer}</p>

                {aiResponse.keyTakeaways && (
                  <div className="mt-3 bg-indigo-950/30 p-3 rounded-xl border border-indigo-500/20">
                    <h4 className="text-xs font-bold text-indigo-300 mb-2">Key Takeaways:</h4>
                    <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                      {aiResponse.keyTakeaways.map((item: string, i: number) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center space-x-2">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
              placeholder="Type your academic query..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition"
            />
            <button
              onClick={() => handleAsk()}
              disabled={!query.trim() || loading}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl disabled:opacity-50 transition shadow-lg shadow-indigo-600/30"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

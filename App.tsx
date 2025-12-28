import React, { useState } from 'react';
import { analyzeNewsContent } from './services/geminiService';
import { AnalysisResult } from './types';
import AnalysisResults from './components/AnalysisResults';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const data = await analyzeNewsContent(input);
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col font-sans overflow-hidden">
      
      {/* Yellow Header - Full Width */}
      <header className="bg-[#ffde59] p-5 px-10 flex justify-between items-center shrink-0 shadow-md">
        <div className="flex items-center gap-3 text-[#1a1a1a]">
          <div className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center shadow-lg">
            <span className="text-[#ffde59] font-black text-2xl">V</span>
          </div>
          <h1 className="text-3xl font-black tracking-tighter">Fake News Detector by AI</h1>
        </div>
        <div className="text-sm font-bold text-[#1a1a1a] uppercase tracking-widest border-l-2 border-[#1a1a1a]/20 pl-4">
          DEVELOPED BY <span className="bg-[#1a1a1a] text-[#ffde59] px-2 py-0.5 rounded ml-1">ZEE.AI</span>
        </div>
      </header>

      {/* Main Content - Expanded to Full Width */}
      <main className="flex-1 overflow-hidden flex flex-col p-6 gap-6 bg-white">
        
        {/* Input Section - Professional White Card */}
        <div className="w-full bg-white rounded-3xl border-2 border-slate-50 p-6 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] shrink-0 flex flex-col gap-4">
          <textarea
            className="w-full h-28 p-6 bg-slate-50/50 rounded-2xl text-slate-700 outline-none focus:ring-4 focus:ring-[#ffde59]/20 border border-transparent focus:border-[#ffde59] transition-all resize-none text-lg italic shadow-inner"
            placeholder="Paste the news article or claim here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          
          <div className="flex items-center justify-center gap-6">
            <button 
              onClick={() => setInput('')}
              className="px-12 py-3 bg-[#1a1a1a] text-white rounded-full font-bold text-sm shadow-xl hover:bg-slate-800 transition-all active:scale-95"
            >
              Clear
            </button>
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="px-14 py-3 bg-[#ffde59] text-[#1a1a1a] rounded-full font-black text-sm shadow-xl hover:shadow-[#ffde59]/40 transition-all active:scale-95 disabled:bg-slate-200"
            >
              {isAnalyzing ? 'ANALYZING...' : 'ANALYZE CONTENT'}
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest justify-center">
            <span className="w-4 h-4 bg-[#ffde59] rounded-full flex items-center justify-center text-[#1a1a1a] text-[8px]">i</span>
            AI Engine: zee.AI Powered by Groq-Llama3
          </div>
        </div>

        {/* Results Area - Big Black Card */}
        <div className="flex-1 bg-[#1a1a1a] rounded-[40px] p-10 overflow-y-auto custom-scrollbar shadow-2xl relative border-t-8 border-[#ffde59]">
          {result ? (
            <AnalysisResults result={result} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-6">
               <div className="w-24 h-1 bg-[#ffde59] rounded-full opacity-30 animate-pulse"></div>
               <p className="font-bold uppercase tracking-[0.4em] text-xs opacity-40">System Idle: Awaiting Data Input</p>
            </div>
          )}
        </div>
      </main>

      {/* Mini Footer */}
      <footer className="bg-white py-3 border-t border-slate-100 text-center">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">
          © 2025 Fake News Detector | <span className="text-[#1a1a1a]">GLOBAL TRUTH VERIFICATION SYSTEM</span>

        </p>
      </footer>
    </div>
  );
};

export default App;


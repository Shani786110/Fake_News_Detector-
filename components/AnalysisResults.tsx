
import React from 'react';
import { AnalysisResult } from '../types';
import ScoreGauge from './ScoreGauge';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ result }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ScoreGauge score={result.score} />
        
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Executive Verdict</h3>
            <div className={`inline-block px-4 py-1.5 rounded-lg font-bold text-white mb-4 ${
              result.verdict === 'Reliable' ? 'bg-green-600' : 
              result.verdict === 'Questionable' ? 'bg-yellow-500' : 'bg-red-600'
            }`}>
              {result.verdict}
            </div>
            <p className="text-slate-600 leading-relaxed">{result.summary}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h4 className="text-xs font-bold text-blue-800 uppercase tracking-widest mb-1">Bias Profile</h4>
                <p className="text-slate-700 text-sm">{result.bias}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                <h4 className="text-xs font-bold text-purple-800 uppercase tracking-widest mb-1">Tone & Sentiment</h4>
                <p className="text-slate-700 text-sm">{result.sentiment}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-800">Claim Verification</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {result.keyClaims.map((claim, idx) => (
            <div key={idx} className="p-6">
              <div className="flex items-start gap-4">
                <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${claim.isVerified ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {claim.isVerified ? '✓' : '✗'}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-1">{claim.claim}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{claim.explanation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Logical Fallacies Detected</h3>
          {result.logicalFallacies.length > 0 ? (
            <ul className="space-y-2">
              {result.logicalFallacies.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-600 text-sm">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                  {f}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500 italic">No significant logical fallacies identified.</p>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Verified Sources</h3>
          {result.sources.length > 0 ? (
            <div className="space-y-3">
              {result.sources.map((s, i) => (
                <a 
                  key={i} 
                  href={s.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-sm font-medium text-slate-700"
                >
                  {s.title}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 italic">No external grounding sources found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalysisResults;


import React from 'react';

interface ScoreGaugeProps {
  score: number;
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
  const getColor = (s: number) => {
    if (s >= 80) return 'text-green-600';
    if (s >= 50) return 'text-yellow-500';
    return 'text-red-600';
  };

  const getBgColor = (s: number) => {
    if (s >= 80) return 'bg-green-100';
    if (s >= 50) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  // SVG Circle math
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white shadow-sm border border-slate-100">
      <div className="relative inline-flex">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            className="text-slate-200"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="64"
            cy="64"
          />
          <circle
            className={getColor(score)}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="64"
            cy="64"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-3xl font-bold ${getColor(score)}`}>{score}</span>
        </div>
      </div>
      <p className="mt-3 font-semibold text-slate-700">Reliability Score</p>
      <div className={`mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getBgColor(score)} ${getColor(score)}`}>
        {score >= 80 ? 'High' : score >= 50 ? 'Medium' : 'Low'}
      </div>
    </div>
  );
};

export default ScoreGauge;

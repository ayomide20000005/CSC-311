
import React from 'react';
import { StudyQuestion } from '../types';
import { FileText, Cpu, Layout, Activity, Database, Share2 } from 'lucide-react';

interface QuestionCardProps {
  data: StudyQuestion;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ data }) => {
  const getIcon = (id: number) => {
    if (id <= 6) return <Activity className="text-indigo-500" size={20} />;
    return <Cpu className="text-emerald-500" size={20} />;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300 mb-6 break-inside-avoid">
      <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
        {getIcon(data.id)}
        <h2 className="text-lg font-bold text-slate-800">
          {data.id}. {data.title}
        </h2>
      </div>
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          {data.content.map((text, idx) => (
            <p key={idx} className="text-slate-600 leading-relaxed text-sm md:text-base">
              {text}
            </p>
          ))}
        </div>

        {data.diagramType === 'triangle' && (
          <div className="my-4 p-4 bg-indigo-50/50 rounded-lg border border-indigo-100 flex justify-center">
            <svg viewBox="0 0 400 150" className="w-full max-w-md h-auto">
              {/* Support */}
              <line x1="50" y1="130" x2="350" y2="130" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />
              {/* Triangle MF */}
              <path d="M 50 130 L 200 30 L 350 130" fill="rgba(99, 102, 241, 0.1)" stroke="#6366f1" strokeWidth="3" />
              {/* Labels */}
              <text x="50" y="145" fontSize="12" fill="#64748b" textAnchor="middle">Support Start</text>
              <text x="350" y="145" fontSize="12" fill="#64748b" textAnchor="middle">Support End</text>
              <text x="200" y="25" fontSize="12" fill="#4338ca" textAnchor="middle" fontWeight="bold">Core (μ=1)</text>
              <text x="110" y="90" fontSize="12" fill="#64748b" textAnchor="middle">Boundary</text>
            </svg>
          </div>
        )}

        {data.subsections && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {data.subsections.map((sub, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <h3 className="text-sm font-semibold text-slate-700 mb-1 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  {sub.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {sub.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;

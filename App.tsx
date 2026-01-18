
import React, { useRef, useState } from 'react';
import { studyData } from './data';
import QuestionCard from './components/QuestionCard';
import { Download, BookOpen, GraduationCap, Github, FileDown, Layers, BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const printRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BrainCircuit className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-none">FuzzyAI Scholar</h1>
              <p className="text-xs text-slate-500 font-medium">Smart Concept Explorer</p>
            </div>
          </div>
          
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition-all shadow-sm shadow-indigo-200"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Export to PDF</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-10 text-center no-print">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">
            Study Guide 2024
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Fuzzy Logic & Neural Networks
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            A comprehensive overview of complex computational intelligence concepts. Explore everything from membership functions to the backpropagation algorithm.
          </p>
        </div>

        {/* Printable View */}
        <div ref={printRef} className="print-section">
          <div className="hidden print-only mb-8 text-center border-b-2 border-slate-900 pb-4">
             <h1 className="text-2xl font-bold">Fuzzy Logic & ANN: Comprehensive Guide</h1>
             <p className="text-sm text-gray-600">Generated via FuzzyAI Scholar</p>
          </div>

          <div className="columns-1 md:columns-2 gap-6 space-y-6">
            {studyData.map((item) => (
              <QuestionCard key={item.id} data={item} />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <GraduationCap size={18} />
              <span>Created for Academic Excellence</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Documentation</a>
              <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Resources</a>
              <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1">
                <Github size={16} />
                GitHub
              </a>
            </div>
            <p className="text-slate-400 text-sm">© 2024 FuzzyAI Scholar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;


import React from 'react';
import { Goal } from '../types';
import { X, Sparkles, Plus, Loader2 } from 'lucide-react';

interface SparkModalProps {
  goal: Goal;
  suggestions: { title: string; description: string }[];
  isLoading: boolean;
  onClose: () => void;
  onAddTask: (taskTitle: string) => void;
}

const SparkModal: React.FC<SparkModalProps> = ({ goal, suggestions, isLoading, onClose, onAddTask }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in fade-in duration-300">
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
          >
            <X size={20} />
          </button>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles size={24} className="animate-bounce" />
            <h3 className="text-2xl font-bold heading-font tracking-tight">AI Spark</h3>
          </div>
          <p className="text-indigo-100 text-sm font-medium opacity-90">
            Fun ways to move closer to: <span className="text-white font-bold">"{goal.title}"</span>
          </p>
        </div>

        <div className="p-8 min-h-[320px] flex flex-col">
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-5">
              <div className="relative">
                <Loader2 size={48} className="text-indigo-600 animate-spin" />
                <Sparkles size={16} className="text-amber-400 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <div className="text-center">
                <p className="text-slate-800 font-bold text-base mb-1">Dreaming up ideas...</p>
                <p className="text-slate-400 text-sm">Gemini is curating fun micro-tasks for you.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {suggestions.map((s, idx) => (
                <div 
                  key={idx}
                  className="group bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-indigo-200 transition-all hover:bg-white hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="font-bold text-slate-800 mb-1">{s.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{s.description}</p>
                    </div>
                    <button 
                      onClick={() => onAddTask(s.title)}
                      className="p-2 bg-white border border-slate-200 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm flex-shrink-0"
                      title="Add to Journal"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              ))}
              
              <div className="pt-6 text-center">
                <button 
                  onClick={onClose}
                  className="text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-indigo-600 transition-colors"
                >
                  Maybe later
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SparkModal;

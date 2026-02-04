
import React from 'react';
import { AISuggestion } from '../types';
import { Sparkles, ArrowRight, Zap, Combine, Lightbulb, Ghost } from 'lucide-react';

interface AISuggestionsProps {
  suggestions: AISuggestion[];
  onAction: (suggestion: AISuggestion) => void;
  isLoading: boolean;
}

const AISuggestions: React.FC<AISuggestionsProps> = ({ suggestions, onAction, isLoading }) => {
  return (
    <div className="bg-white/40 backdrop-blur-xl border border-white rounded-[3.5rem] p-10 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg text-indigo-600">
            <Sparkles size={24} className={isLoading ? "animate-spin" : ""} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">AI Advisor</h3>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Contextual Engine</p>
          </div>
        </div>
        {isLoading && (
          <div className="flex gap-1.5">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse flex gap-6">
              <div className="w-14 h-14 bg-white/50 rounded-2xl"></div>
              <div className="flex-1 space-y-3 py-2">
                <div className="h-2.5 bg-white/50 rounded w-1/4"></div>
                <div className="h-4 bg-white/50 rounded w-full"></div>
              </div>
            </div>
          ))}
        </div>
      ) : suggestions.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Lightbulb size={36} className="text-slate-200" />
          </div>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Awaiting Vision...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {suggestions.map((suggestion, idx) => (
            <div
              key={idx}
              className="group p-8 bg-white/60 border border-white rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500"
            >
              <div className="flex items-start gap-6 mb-6">
                <div className={`w-14 h-14 flex-shrink-0 rounded-2xl flex items-center justify-center shadow-sm ${
                  suggestion.type === 'synergy' ? 'bg-pink-50 text-pink-600' : 
                  suggestion.type === 'task' ? 'bg-amber-50 text-amber-600' : 
                  'bg-indigo-50 text-indigo-600'
                }`}>
                  {suggestion.type === 'synergy' ? <Combine size={24} /> : 
                   suggestion.type === 'task' ? <Zap size={24} /> : 
                   <Sparkles size={24} />}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-base mb-2 uppercase tracking-tight">{suggestion.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">{suggestion.description}</p>
                </div>
              </div>
              
              {suggestion.actionable && (
                <button
                  onClick={() => onAction(suggestion)}
                  className="w-full flex items-center justify-between text-[10px] font-black text-indigo-600 bg-white border border-indigo-50 px-6 py-4 rounded-2xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all group/btn"
                >
                  <span className="uppercase tracking-widest">{suggestion.actionable}</span>
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Background flare */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-200/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
    </div>
  );
};

export default AISuggestions;


import React, { useState, useRef, useEffect } from 'react';
import { Task, Goal, JournalAnalysis } from '../types';
import { CheckCircle2, Mic, Send, Notebook, Sparkles, Loader2, Plus, ArrowRight, Activity, Trash2, MicOff } from 'lucide-react';
import { analyzeJournalEntry } from '../services/geminiService';

interface JournalProps {
  goals: Goal[];
  tasks: Task[];
  onAddTask: (goalId: string, title: string, isCompleted?: boolean) => void;
  onToggleTask: (taskId: string) => void;
}

const Journal: React.FC<JournalProps> = ({ goals, tasks, onAddTask, onToggleTask }) => {
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<JournalAnalysis | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  
  // Ref for speech recognition
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        setContent(transcript);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      setContent('');
      recognitionRef.current?.start();
      setIsRecording(true);
    }
  };

  const handleAnalyze = async () => {
    if (!content.trim()) return;
    setIsAnalyzing(true);
    setAnalysis(null);
    try {
      const result = await analyzeJournalEntry(content, goals);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const addAccomplishment = (goalId: string, title: string) => {
    onAddTask(goalId, title, true);
  };

  const addSuggestion = (goalId: string, title: string) => {
    onAddTask(goalId, title, false);
    // Clear the specific suggestion from UI after adding
    if (analysis) {
      setAnalysis({
        ...analysis,
        suggestions: analysis.suggestions.filter(s => s.title !== title)
      });
    }
  };

  return (
    <div className="flex flex-col gap-10 max-w-5xl mx-auto">
      {/* Journal Entry Area */}
      <div className="bg-white/40 backdrop-blur-xl rounded-[3rem] p-10 border border-white shadow-2xl">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-100">
              <Notebook size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-black heading-font text-slate-900 tracking-tight">Journal Workspace</h2>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Speak or write your daily progress</p>
            </div>
          </div>
          
          <div className="flex gap-3">
             <button
              onClick={toggleRecording}
              className={`p-5 rounded-2xl transition-all ${isRecording ? 'bg-rose-500 text-white animate-pulse' : 'bg-white text-slate-400 hover:text-rose-500 shadow-sm border border-slate-100'}`}
            >
              {isRecording ? <MicOff size={24} /> : <Mic size={24} />}
            </button>
          </div>
        </div>

        <div className="relative group">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={isRecording ? "Listening..." : "What happened today? Be descriptive—Gemini will link it to your goals..."}
            className="w-full bg-white/60 border-2 border-slate-100 rounded-[2.5rem] p-8 min-h-[220px] text-xl font-medium text-slate-700 outline-none focus:border-indigo-500 transition-all placeholder:text-slate-300 resize-none shadow-inner"
          />
          <button
            onClick={handleAnalyze}
            disabled={!content.trim() || isAnalyzing}
            className="absolute bottom-6 right-6 flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0"
          >
            {isAnalyzing ? <Loader2 size={24} className="animate-spin" /> : <Sparkles size={24} />}
            <span className="font-black uppercase tracking-widest text-xs">Analyze Progress</span>
          </button>
        </div>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-bottom-6 duration-700">
          {/* Accomplishments Found */}
          <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-white">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Daily Wins Detected</h3>
            </div>
            
            <div className="space-y-4">
              {analysis.accomplishments.map((win, idx) => (
                <div key={idx} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group">
                  <span className="font-bold text-slate-700">{win}</span>
                  <button
                    onClick={() => addAccomplishment(analysis.linkedGoalId || goals[0]?.id || '', win)}
                    className="flex items-center gap-2 text-[10px] font-black uppercase text-indigo-600 hover:bg-indigo-600 hover:text-white px-4 py-2 rounded-xl transition-all"
                  >
                    <Plus size={14} /> Link to Goal
                  </button>
                </div>
              ))}
              {analysis.accomplishments.length === 0 && <p className="text-slate-400 text-sm font-medium italic">No specific tasks detected. Try being more descriptive!</p>}
            </div>
            
            <div className="mt-10 p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
               <div className="flex items-center gap-2 mb-2">
                 <Sparkles size={16} className="text-indigo-600" />
                 <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest">Tactical Insight</span>
               </div>
               <p className="text-indigo-900 font-bold leading-relaxed">{analysis.insight}</p>
            </div>
          </div>

          {/* Suggested Next Steps */}
          <div className="bg-slate-900 rounded-[3rem] p-10 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
            
            <div className="flex items-center gap-3 mb-8 relative">
              <div className="w-10 h-10 bg-white/10 text-white rounded-xl flex items-center justify-center">
                <Activity size={20} />
              </div>
              <h3 className="text-xl font-black tracking-tight">AI Suggested Next Steps</h3>
            </div>

            <div className="space-y-4 relative">
              {analysis.suggestions.map((s, idx) => {
                const goal = goals.find(g => g.id === s.goalId);
                return (
                  <div key={idx} className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">{goal?.title || 'General'}</span>
                      <button 
                        onClick={() => addSuggestion(s.goalId, s.title)}
                        className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <h4 className="font-bold text-lg mb-1">{s.title}</h4>
                    <p className="text-slate-400 text-sm">{s.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Recent History / Feed */}
      <div className="space-y-6">
        <h4 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] px-4">Journey Log</h4>
        <div className="space-y-3">
          {tasks.slice(0, 5).map(task => {
            const goal = goals.find(g => g.id === task.goalId);
            return (
              <div
                key={task.id}
                className="bg-white/60 p-5 rounded-[1.5rem] border border-white flex items-center justify-between group hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4">
                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${task.isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                      {task.isCompleted ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
                   </div>
                   <div>
                     <p className={`font-bold text-slate-800 ${task.isCompleted ? 'line-through text-slate-400' : ''}`}>{task.title}</p>
                     <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{goal?.title}</p>
                   </div>
                </div>
                <button onClick={() => onToggleTask(task.id)} className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-indigo-600 transition-all">
                   <Activity size={18} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Journal;

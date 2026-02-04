
import React from 'react';
import { Goal, Task } from '../types';
import { X, CheckCircle2, Circle, Clock, Target, Plus, Sparkles, TrendingUp, Calendar } from 'lucide-react';

interface GoalDetailModalProps {
  goal: Goal;
  tasks: Task[];
  onClose: () => void;
  onToggleTask: (taskId: string) => void;
  onAddTask: (goalId: string, title: string) => void;
  onGetSpark: (goal: Goal) => void;
}

const GoalDetailModal: React.FC<GoalDetailModalProps> = ({ goal, tasks, onClose, onToggleTask, onAddTask, onGetSpark }) => {
  const goalTasks = tasks.filter(t => t.goalId === goal.id);
  const completedTasks = goalTasks.filter(t => t.isCompleted);
  
  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'career': return 'bg-indigo-600';
      case 'health': return 'bg-emerald-600';
      case 'finance': return 'bg-violet-600';
      case 'travel': return 'bg-amber-600';
      default: return 'bg-slate-900';
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-end bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-2xl h-full bg-slate-50 shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto">
        {/* Header with Image */}
        <div className="relative h-80 w-full">
          <img 
            src={goal.imageUrl} 
            alt={goal.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
          
          <button 
            onClick={onClose}
            className="absolute top-8 left-8 p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-white hover:text-slate-900 transition-all shadow-xl"
          >
            <X size={24} />
          </button>

          <div className="absolute bottom-8 left-10 right-10">
            <div className="flex items-center gap-3 mb-3">
              <span className={`px-4 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-white ${getCategoryColor(goal.category)}`}>
                {goal.category}
              </span>
            </div>
            <h2 className="text-4xl font-black text-white heading-font tracking-tight">{goal.title}</h2>
          </div>
        </div>

        <div className="p-10 space-y-12">
          {/* Progress Overview */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Completion</p>
              <p className="text-3xl font-black text-slate-900">{Math.round(goal.progress)}%</p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Active Tasks</p>
              <p className="text-3xl font-black text-slate-900">{goalTasks.length}</p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Daily Wins</p>
              <p className="text-3xl font-black text-emerald-600">{completedTasks.length}</p>
            </div>
          </div>

          {/* Master Progress Bar */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-400">Roadmap Progress</h4>
              <div className="flex items-center gap-2 text-indigo-600">
                <TrendingUp size={16} />
                <span className="text-xs font-bold">On track for 2024</span>
              </div>
            </div>
            <div className="h-4 w-full bg-slate-200 rounded-full overflow-hidden p-1 shadow-inner">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${getCategoryColor(goal.category)}`}
                style={{ width: `${goal.progress}%` }}
              />
            </div>
          </div>

          {/* Tasks Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Task Roadmap</h3>
              <button 
                onClick={() => onGetSpark(goal)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all"
              >
                <Sparkles size={14} /> Spark AI Ideas
              </button>
            </div>

            <div className="space-y-3">
              {goalTasks.length === 0 ? (
                <div className="py-12 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
                  <p className="text-slate-400 font-medium">No tasks logged yet.</p>
                  <p className="text-xs text-slate-300">Try journaling about this goal!</p>
                </div>
              ) : (
                goalTasks.map(task => (
                  <div 
                    key={task.id}
                    onClick={() => onToggleTask(task.id)}
                    className={`group flex items-center justify-between p-6 rounded-2xl border transition-all cursor-pointer
                      ${task.isCompleted ? 'bg-emerald-50 border-emerald-100 opacity-75' : 'bg-white border-slate-100 hover:border-indigo-200 hover:shadow-lg'}
                    `}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`transition-colors ${task.isCompleted ? 'text-emerald-500' : 'text-slate-300 group-hover:text-indigo-400'}`}>
                        {task.isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                      </div>
                      <div>
                        <p className={`font-bold transition-all ${task.isCompleted ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1 text-[10px] font-black uppercase text-slate-400">
                            <Calendar size={10} />
                            {new Date(task.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Add */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white">
            <h4 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2">
              <Plus size={18} className="text-indigo-400" /> Quick Ambition
            </h4>
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="What's the next step?"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onAddTask(goal.id, (e.target as HTMLInputElement).value);
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
                className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:bg-white/20 transition-all placeholder:text-white/30"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalDetailModal;

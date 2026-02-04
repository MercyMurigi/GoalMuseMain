
import React, { useState } from 'react';
import { Goal } from '../types';
import { Plus, Target, CheckCircle2, Pencil, Sparkles, Rocket, LayoutGrid, GripVertical, MoreHorizontal } from 'lucide-react';

interface VisionBoardProps {
  goals: Goal[];
  onAddGoal: () => void;
  onEditGoal: (goal: Goal) => void;
  onSelectGoal: (goal: Goal) => void;
  onGetSpark: (goal: Goal) => void;
  onReorder: (startIndex: number, endIndex: number) => void;
}

const VisionBoard: React.FC<VisionBoardProps> = ({ goals, onAddGoal, onEditGoal, onSelectGoal, onGetSpark, onReorder }) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const getCategoryTheme = (category: string) => {
    switch (category.toLowerCase()) {
      case 'career': return { color: 'text-indigo-600', bg: 'bg-indigo-50', bar: 'from-indigo-600 to-blue-500' };
      case 'health': return { color: 'text-emerald-600', bg: 'bg-emerald-50', bar: 'from-emerald-600 to-teal-500' };
      case 'travel': return { color: 'text-amber-600', bg: 'bg-amber-50', bar: 'from-amber-600 to-orange-500' };
      case 'lifestyle': return { color: 'text-rose-600', bg: 'bg-rose-50', bar: 'from-rose-600 to-pink-500' };
      case 'finance': return { color: 'text-violet-600', bg: 'bg-violet-50', bar: 'from-violet-600 to-indigo-500' };
      default: return { color: 'text-slate-600', bg: 'bg-slate-50', bar: 'from-slate-600 to-slate-400' };
    }
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // Small delay to make sure the original element stays visible while the "ghost" is created
    setTimeout(() => {
      (e.target as HTMLElement).classList.add('opacity-0');
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setDraggedIndex(null);
    setDragOverIndex(null);
    (e.target as HTMLElement).classList.remove('opacity-0');
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === index) return;
    setDragOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      onReorder(draggedIndex, index);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Workspace Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/40 backdrop-blur-md p-6 rounded-[2.5rem] border border-white shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <LayoutGrid size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black heading-font text-slate-900 tracking-tight">Vision Workspace</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Drag to prioritize your path</p>
          </div>
        </div>
        
        <button
          onClick={onAddGoal}
          className="group flex items-center gap-3 bg-slate-900 text-white px-6 py-3.5 rounded-2xl transition-all hover:bg-indigo-600 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 font-bold text-sm"
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform" />
          <span className="uppercase tracking-widest text-[10px] font-black">New Vision</span>
        </button>
      </div>

      {goals.length === 0 ? (
        <div className="py-32 bg-white/30 backdrop-blur-sm rounded-[3rem] border-2 border-slate-200 border-dashed flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
             <Rocket size={40} className="text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Workspace Empty</h3>
          <p className="text-slate-400 max-w-xs mb-8 text-sm">Your future starts with a single intention.</p>
          <button onClick={onAddGoal} className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-lg">
            + Create Vision
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
          {goals.map((goal, index) => {
            const theme = getCategoryTheme(goal.category);
            const isDraggingOver = dragOverIndex === index;
            
            return (
              <div
                key={goal.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                className={`group relative bg-white rounded-[2rem] overflow-hidden border-2 transition-all duration-300 flex flex-col h-full cursor-default
                  ${isDraggingOver ? 'border-indigo-400 border-dashed bg-indigo-50 scale-[1.02] shadow-xl z-10' : 'border-white shadow-sm hover:shadow-xl hover:-translate-y-1'}
                `}
              >
                {/* Grip Handle (visible on hover) */}
                <div className="absolute top-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing p-2 bg-white/60 backdrop-blur-md rounded-xl text-slate-400 hover:text-indigo-600">
                  <GripVertical size={16} />
                </div>

                {/* Top Actions (visible on hover) */}
                <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onEditGoal(goal); }}
                    className="p-2 bg-white/80 backdrop-blur-md text-slate-600 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                  >
                    <Pencil size={14} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onGetSpark(goal); }}
                    className="p-2 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-all"
                  >
                    <Sparkles size={14} />
                  </button>
                </div>

                {/* Compact Visual */}
                <div 
                  className="h-44 relative overflow-hidden cursor-pointer"
                  onClick={() => onSelectGoal(goal)}
                >
                  <img
                    src={goal.imageUrl || `https://picsum.photos/seed/${goal.id}/800/800`}
                    alt={goal.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border border-white/20 backdrop-blur-md bg-white/20 text-white">
                      {goal.category}
                    </span>
                  </div>
                </div>

                {/* Compact Content */}
                <div className="p-6 flex flex-col flex-1 bg-white">
                  <div className="flex-1 mb-6">
                    <h3 className="text-xl font-black text-slate-900 leading-tight tracking-tight mb-2 group-hover:text-indigo-600 transition-colors">
                      {goal.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 font-medium">
                      {goal.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 size={12} className={theme.color} />
                        <span>{goal.milestones.filter(m => m.isCompleted).length}/{goal.milestones.length} Tasks</span>
                      </div>
                      <span className="text-slate-800">{Math.round(goal.progress)}%</span>
                    </div>
                    
                    <div className="w-full bg-slate-50 rounded-full h-2 overflow-hidden border border-slate-100">
                      <div
                        className={`bg-gradient-to-r ${theme.bar} h-full rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Priority Indicator Dot */}
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-slate-50 rounded-tl-2xl flex items-center justify-center text-[10px] font-black text-slate-300 border-l border-t border-slate-100">
                  {index + 1}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default VisionBoard;

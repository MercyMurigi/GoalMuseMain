
import React, { useState, useEffect, useCallback } from 'react';
import { Goal, Task, AISuggestion, Milestone } from './types';
import VisionBoard from './components/VisionBoard';
import Journal from './components/Journal';
import Dashboard from './components/Dashboard';
import SparkModal from './components/SparkModal';
import GoalModal from './components/GoalModal';
import GoalDetailModal from './components/GoalDetailModal';
import { getFunMicroTasks } from './services/geminiService';
import { LayoutDashboard, Target, BookOpen, Settings, Bell, Search, Sparkles, User, Menu, ChevronRight } from 'lucide-react';

const INITIAL_GOALS: Goal[] = [
  {
    id: '1',
    title: 'Global Speaker',
    description: 'Deliver a keynote at a major tech conference.',
    category: 'Career',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74dea327912?w=800&auto=format&fit=crop&q=60',
    progress: 35,
    milestones: [
      { id: 'm1', title: 'Write 5 blog posts', isCompleted: true },
      { id: 'm2', title: 'Submit 3 CFPs', isCompleted: false },
      { id: 'm3', title: 'Prepare 20-min talk', isCompleted: false },
    ],
    createdAt: Date.now(),
  },
  {
    id: '2',
    title: 'Own a Tesla',
    description: 'Purchase a Model S Plaid by end of year.',
    category: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop&q=60',
    progress: 15,
    milestones: [
      { id: 'm4', title: 'Save $10k', isCompleted: true },
      { id: 'm5', title: 'Test drive', isCompleted: false },
      { id: 'm6', title: 'Apply for financing', isCompleted: false },
    ],
    createdAt: Date.now(),
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<'board' | 'journal' | 'stats'>('board');
  const [goals, setGoals] = useState<Goal[]>(INITIAL_GOALS);
  const [tasks, setTasks] = useState<Task[]>([]);
  
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [activeSparkGoal, setActiveSparkGoal] = useState<Goal | null>(null);
  const [sparkSuggestions, setSparkSuggestions] = useState<{title: string, description: string}[]>([]);
  const [isSparkLoading, setIsSparkLoading] = useState(false);

  const handleSaveGoal = (goalData: Partial<Goal>) => {
    if (editingGoal) {
      setGoals(prev => prev.map(g => g.id === editingGoal.id ? { ...g, ...goalData } : g));
    } else {
      const newGoal: Goal = {
        id: Math.random().toString(36).substr(2, 9),
        title: goalData.title || 'Untitled Goal',
        description: goalData.description || '',
        category: goalData.category || 'Personal',
        imageUrl: goalData.imageUrl || `https://picsum.photos/seed/${Math.random()}/800/600`,
        progress: 0,
        milestones: [{ id: 'm' + Math.random(), title: 'Initial Milestone', isCompleted: false }],
        createdAt: Date.now(),
        ...goalData
      };
      setGoals([...goals, newGoal]);
    }
    setIsGoalModalOpen(false);
    setEditingGoal(null);
  };

  const handleReorderGoals = (startIndex: number, endIndex: number) => {
    const result = Array.from(goals);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setGoals(result);
  };

  const handleAddTask = (goalId: string, title: string, isCompleted: boolean = false) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      goalId,
      title,
      isCompleted,
      impact: 'medium',
      createdAt: Date.now()
    };
    
    setTasks(prev => {
      const newTasks = [newTask, ...prev];
      setTimeout(() => updateGoalProgress(goalId, newTasks), 0);
      return newTasks;
    });
  };

  const handleToggleTask = (taskId: string) => {
    setTasks(prev => {
      const updated = prev.map(t => t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t);
      const affectedTask = updated.find(t => t.id === taskId);
      if (affectedTask) updateGoalProgress(affectedTask.goalId, updated);
      return updated;
    });
  };

  const updateGoalProgress = (goalId: string, currentTasks: Task[]) => {
    setGoals(prev => {
      const updatedGoals = prev.map(g => {
        if (g.id === goalId) {
          const goalTasks = currentTasks.filter(t => t.goalId === goalId);
          const total = goalTasks.length || 1;
          const completedCount = goalTasks.filter(t => t.isCompleted).length;
          const progress = Math.min(100, Math.round((completedCount / total) * 100));
          return { ...g, progress };
        }
        return g;
      });
      
      // Also update selectedGoal if it's currently open
      if (selectedGoal && selectedGoal.id === goalId) {
        const matchingGoal = updatedGoals.find(g => g.id === goalId);
        if (matchingGoal) setSelectedGoal(matchingGoal);
      }
      
      return updatedGoals;
    });
  };

  const handleGetSpark = async (goal: Goal) => {
    setActiveSparkGoal(goal);
    setIsSparkLoading(true);
    setSparkSuggestions([]);
    try {
      const results = await getFunMicroTasks(goal);
      setSparkSuggestions(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSparkLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-transparent">
      {/* Floating Slim Navigation */}
      <nav className="fixed left-6 top-6 bottom-6 w-20 bg-white/80 backdrop-blur-xl border border-white rounded-[2.5rem] flex flex-col items-center py-10 z-50 shadow-2xl">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-100 hover:scale-110 transition-transform cursor-pointer mb-12">
          <Sparkles size={24} />
        </div>
        
        <div className="flex flex-col gap-8">
          {[
            { id: 'board', icon: Target, label: 'Board' },
            { id: 'journal', icon: BookOpen, label: 'Journal' },
            { id: 'stats', icon: LayoutDashboard, label: 'Insights' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id as any)}
              className={`p-4 rounded-2xl transition-all relative group ${view === item.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}
            >
              <item.icon size={24} strokeWidth={view === item.id ? 2.5 : 2} />
              <span className="absolute left-full ml-4 px-3 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-6">
          <button className="p-4 text-slate-400 hover:text-indigo-600 transition-colors">
            <Settings size={24} />
          </button>
          <div className="w-12 h-12 rounded-2xl overflow-hidden ring-4 ring-white shadow-lg cursor-pointer hover:scale-105 transition-transform">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="User" />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 ml-32 mr-10 py-6 flex flex-col gap-8 min-w-0">
        <header className="h-20 flex items-center justify-between px-4">
          <div className="flex flex-col">
            <h1 className="text-3xl font-black heading-font tracking-tight text-slate-900 text-shadow-sm">VisionArc</h1>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">Personal Evolution Engine</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative w-72 hidden md:block group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search your future..."
                className="w-full bg-white/50 border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-sm font-medium outline-none focus:ring-4 focus:ring-indigo-50 focus:bg-white transition-all border-none shadow-sm"
              />
            </div>
            <div className="flex gap-3">
              <button className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-2xl transition-all shadow-sm bg-white/50 border border-white">
                <Bell size={20} />
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 max-w-[1600px] w-full mx-auto">
          {view === 'board' && (
            <VisionBoard
              goals={goals}
              onAddGoal={() => { setEditingGoal(null); setIsGoalModalOpen(true); }}
              onEditGoal={(g) => { setEditingGoal(g); setIsGoalModalOpen(true); }}
              onSelectGoal={(g) => setSelectedGoal(g)}
              onGetSpark={handleGetSpark}
              onReorder={handleReorderGoals}
            />
          )}
          {view === 'journal' && (
            <Journal
              goals={goals}
              tasks={tasks}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
            />
          )}
          {view === 'stats' && (
            <Dashboard goals={goals} tasks={tasks} />
          )}
        </div>
      </main>

      {isGoalModalOpen && (
        <GoalModal
          goal={editingGoal}
          onClose={() => { setIsGoalModalOpen(false); setEditingGoal(null); }}
          onSave={handleSaveGoal}
        />
      )}
      {selectedGoal && (
        <GoalDetailModal
          goal={selectedGoal}
          tasks={tasks}
          onClose={() => setSelectedGoal(null)}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onGetSpark={handleGetSpark}
        />
      )}
      {activeSparkGoal && (
        <SparkModal 
          goal={activeSparkGoal}
          suggestions={sparkSuggestions}
          isLoading={isSparkLoading}
          onClose={() => setActiveSparkGoal(null)}
          onAddTask={(title) => { handleAddTask(activeSparkGoal.id, title); setActiveSparkGoal(null); }}
        />
      )}
    </div>
  );
};

export default App;

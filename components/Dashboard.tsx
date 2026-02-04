
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Goal, Task } from '../types';
import { TrendingUp, Award, Clock, Flame, BarChart3, PieChart as PieIcon } from 'lucide-react';

interface DashboardProps {
  goals: Goal[];
  tasks: Task[];
}

const Dashboard: React.FC<DashboardProps> = ({ goals, tasks }) => {
  const chartData = goals.map(g => ({
    name: g.title,
    progress: g.progress,
    tasks: tasks.filter(t => t.goalId === g.id).length
  }));

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.isCompleted).length;
  const avgProgress = goals.length > 0 ? Math.round(goals.reduce((acc, g) => acc + g.progress, 0) / goals.length) : 0;

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="glass p-8 rounded-[2.5rem] card-shadow border-white/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-700">
            <TrendingUp size={100} />
          </div>
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="p-4 bg-indigo-50 text-indigo-600 rounded-3xl shadow-lg shadow-indigo-100">
              <TrendingUp size={32} />
            </div>
          </div>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest relative z-10">Mastery Level</p>
          <h3 className="text-4xl font-black text-slate-800 mt-2 relative z-10">{avgProgress}%</h3>
        </div>
        
        <div className="glass p-8 rounded-[2.5rem] card-shadow border-white/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-700 text-emerald-600">
            <Award size={100} />
          </div>
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-3xl shadow-lg shadow-emerald-100">
              <Award size={32} />
            </div>
          </div>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest relative z-10">Goal Points</p>
          <h3 className="text-4xl font-black text-slate-800 mt-2 relative z-10">{completedTasks * 50}</h3>
        </div>

        <div className="glass p-8 rounded-[2.5rem] card-shadow border-white/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-700 text-amber-600">
            <Flame size={100} />
          </div>
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="p-4 bg-amber-50 text-amber-600 rounded-3xl shadow-lg shadow-amber-100">
              <Flame size={32} />
            </div>
          </div>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest relative z-10">Burn Streak</p>
          <h3 className="text-4xl font-black text-slate-800 mt-2 relative z-10">7 Days</h3>
        </div>

        <div className="glass p-8 rounded-[2.5rem] card-shadow border-white/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-700 text-violet-600">
            <Clock size={100} />
          </div>
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="p-4 bg-violet-50 text-violet-600 rounded-3xl shadow-lg shadow-violet-100">
              <Clock size={32} />
            </div>
          </div>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest relative z-10">Manifesting</p>
          <h3 className="text-4xl font-black text-slate-800 mt-2 relative z-10">18h</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="glass p-10 rounded-[3rem] card-shadow border-white/50">
          <div className="flex items-center gap-4 mb-10">
             <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
               <BarChart3 size={24} />
             </div>
             <h4 className="text-2xl font-black text-slate-800 heading-font tracking-tight">Vision Progress</h4>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 800 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 800 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)', fontWeight: 800 }}
                  cursor={{ fill: '#f8fafc', radius: 16 }}
                />
                <Bar dataKey="progress" radius={[12, 12, 12, 12]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-10 rounded-[3rem] card-shadow border-white/50">
          <div className="flex items-center gap-4 mb-10">
             <div className="p-3 bg-pink-100 text-pink-600 rounded-2xl">
               <PieIcon size={24} />
             </div>
             <h4 className="text-2xl font-black text-slate-800 heading-font tracking-tight">Energy Focus</h4>
          </div>
          <div className="h-80 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={8}
                  dataKey="tasks"
                  stroke="none"
                  cornerRadius={12}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)', fontWeight: 800 }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center score */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Total Energy</p>
              <p className="text-4xl font-black text-slate-800">{totalTasks}</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {chartData.map((entry, index) => (
              <div key={index} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-50">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                <span className="text-[10px] text-slate-600 font-black uppercase">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

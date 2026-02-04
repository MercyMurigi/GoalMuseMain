
import React, { useState, useEffect } from 'react';
import { Goal } from '../types';
import { X, Sparkles, Image as ImageIcon, Loader2, Save } from 'lucide-react';
import { generateGoalImage } from '../services/geminiService';

interface GoalModalProps {
  goal?: Goal | null;
  onClose: () => void;
  onSave: (goalData: Partial<Goal>) => void;
}

const GoalModal: React.FC<GoalModalProps> = ({ goal, onClose, onSave }) => {
  const [title, setTitle] = useState(goal?.title || '');
  const [description, setDescription] = useState(goal?.description || '');
  const [category, setCategory] = useState(goal?.category || 'Personal');
  const [imageUrl, setImageUrl] = useState(goal?.imageUrl || '');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  useEffect(() => {
    if (goal) {
      setTitle(goal.title);
      setDescription(goal.description);
      setCategory(goal.category);
      setImageUrl(goal.imageUrl);
    }
  }, [goal]);

  const handleGenerateImage = async () => {
    if (!title) return;
    setIsGeneratingImage(true);
    const generated = await generateGoalImage(title, description);
    if (generated) {
      setImageUrl(generated);
    }
    setIsGeneratingImage(false);
  };

  const handleSave = () => {
    onSave({
      title,
      description,
      category,
      imageUrl
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 heading-font">
              {goal ? 'Edit Your Vision' : 'Define a New Vision'}
            </h3>
            <p className="text-slate-500 text-sm">Every great achievement starts with a clear image.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="What is your ambition?"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the feeling of reaching this goal..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 h-32 resize-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {['Personal', 'Career', 'Health', 'Finance', 'Travel', 'Lifestyle'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${category === cat ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Visual Representation</label>
              <div className="aspect-video w-full bg-slate-100 rounded-[2rem] overflow-hidden relative border-2 border-dashed border-slate-200 group">
                {imageUrl ? (
                  <img src={imageUrl} alt="Vision" className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                    <ImageIcon size={48} strokeWidth={1} />
                    <p className="text-xs font-medium mt-2">No image selected</p>
                  </div>
                )}
                {isGeneratingImage && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center text-indigo-600">
                    <Loader2 size={32} className="animate-spin mb-2" />
                    <p className="text-xs font-bold uppercase animate-pulse">Gemini is creating...</p>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={handleGenerateImage}
                  disabled={!title || isGeneratingImage}
                  className="flex-1 flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 disabled:opacity-50 font-bold py-3 rounded-2xl transition-all border border-indigo-100"
                >
                  <Sparkles size={18} />
                  <span>AI Generate</span>
                </button>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Or Paste Image URL</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-slate-50 flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 bg-white border border-slate-200 text-slate-600 font-bold py-4 rounded-2xl hover:bg-slate-100 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!title}
            className="flex-[2] bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save size={20} />
            <span>{goal ? 'Update Goal' : 'Save Goal'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoalModal;

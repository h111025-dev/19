import React, { useState } from 'react';
import { ListTodo, Calendar, Plus, Trash2, Tag, BookOpen } from 'lucide-react';
import { PaperClip } from './DoodleDecor';

export default function Sidebar({ 
  categories, 
  onAddCategory, 
  onDeleteCategory, 
  activeCategory, 
  setActiveCategory, 
  activeView, 
  setActiveView,
  taskCountByCat,
  taskCountToday
}) {
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState('marker-cyan');

  const colorOptions = [
    { class: 'marker-cyan', label: '天藍' },
    { class: 'marker-orange', label: '橘子' },
    { class: 'marker-green', label: '草綠' },
    { class: 'marker-purple', label: '薰衣草' },
    { class: 'marker-pink', label: '芭比粉' },
    { class: 'marker-yellow', label: '檸檬黃' }
  ];

  const handleAddCat = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    onAddCategory({
      id: 'cat_' + Date.now(),
      name: newCatName.trim(),
      color: newCatColor
    });
    setNewCatName('');
    // Randomize color for next category
    const nextColors = colorOptions.filter(c => c.class !== newCatColor);
    const randomColor = nextColors[Math.floor(Math.random() * nextColors.length)].class;
    setNewCatColor(randomColor);
  };

  return (
    <div className="w-full lg:w-72 flex flex-col gap-6 relative select-none z-10">
      
      {/* 📓 Title Sticker */}
      <div className="relative bg-amber-50 doodle-border doodle-shadow p-5 flex flex-col items-center justify-center transform -rotate-1 relative">
        <PaperClip className="absolute top-[-16px] right-[20px]" />
        <div className="absolute top-[-8px] left-[15px] bg-yellow-200/60 backdrop-blur-[0.5px] h-5 w-16 -rotate-12 border-l border-r border-dashed border-yellow-800/10 shadow-sm"></div>
        <h1 className="text-2xl font-bold tracking-wider text-slate-800 flex items-center gap-2">
          <span>塗鴉任務本</span>
          <span className="font-sans text-xl">📓</span>
        </h1>
        <p className="text-xs text-slate-500 font-sans mt-1">手寫溫度的個人工作台</p>
      </div>

      {/* 📍 Navigation Sticky Note */}
      <div className="bg-amber-50/95 doodle-border doodle-shadow-lg p-5 rotate-1 flex flex-col gap-3 relative">
        <h2 className="text-md font-bold border-b-2 border-slate-700 pb-1 mb-1 text-slate-700 flex items-center gap-2">
          <BookOpen size={16} /> 視圖導覽
        </h2>
        
        {/* All Tasks Tab */}
        <button
          onClick={() => { setActiveView('all'); setActiveCategory(null); }}
          className={`w-full text-left font-semibold py-2 px-3 flex items-center justify-between rounded-lg transition-transform doodle-border-thin hover:scale-[1.02] hover:-rotate-1 ${
            activeView === 'all' && !activeCategory 
              ? 'bg-yellow-200 doodle-shadow' 
              : 'bg-white/80 hover:bg-yellow-50'
          }`}
        >
          <div className="flex items-center gap-2">
            <ListTodo size={18} className="text-slate-700" />
            <span>所有任務</span>
          </div>
          <span className="bg-slate-800 text-white text-xs px-2 py-0.5 rounded-full font-mono">
            {taskCountByCat['all'] || 0}
          </span>
        </button>

        {/* Today Tasks Tab */}
        <button
          onClick={() => { setActiveView('today'); setActiveCategory(null); }}
          className={`w-full text-left font-semibold py-2 px-3 flex items-center justify-between rounded-lg transition-transform doodle-border-thin hover:scale-[1.02] hover:rotate-1 ${
            activeView === 'today' 
              ? 'bg-rose-200 doodle-shadow' 
              : 'bg-white/80 hover:bg-rose-50'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">☀️</span>
            <span>今日任務</span>
          </div>
          <span className="bg-rose-600 text-white text-xs px-2 py-0.5 rounded-full font-mono">
            {taskCountToday}
          </span>
        </button>

        {/* Calendar View Tab */}
        <button
          onClick={() => { setActiveView('calendar'); setActiveCategory(null); }}
          className={`w-full text-left font-semibold py-2 px-3 flex items-center justify-between rounded-lg transition-transform doodle-border-thin hover:scale-[1.02] hover:-rotate-1 ${
            activeView === 'calendar' 
              ? 'bg-teal-200 doodle-shadow' 
              : 'bg-white/80 hover:bg-teal-50'
          }`}
        >
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-slate-700" />
            <span>行事曆月曆</span>
          </div>
          <span className="bg-teal-700 text-white text-xs px-2 py-0.5 rounded-full font-mono">
            📅
          </span>
        </button>
      </div>

      {/* 🏷️ Projects/Categories Sticky Note */}
      <div className="bg-amber-50/90 doodle-border doodle-shadow p-5 -rotate-1 flex flex-col gap-3 relative">
        <h2 className="text-md font-bold border-b-2 border-slate-700 pb-1 mb-1 text-slate-700 flex items-center gap-2">
          <Tag size={16} /> 專案分類
        </h2>

        <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <div 
                key={cat.id}
                className={`group flex items-center justify-between gap-1 p-1.5 rounded-lg border-2 ${
                  isSelected ? 'border-slate-800 doodle-shadow' : 'border-transparent'
                }`}
              >
                <button
                  onClick={() => { setActiveView('all'); setActiveCategory(cat.id); }}
                  className={`flex-1 text-left py-1 px-2.5 rounded-md font-medium text-sm flex items-center gap-2 transition-transform hover:scale-[1.02] ${cat.color}`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span>
                  <span className="truncate">{cat.name}</span>
                  <span className="ml-auto bg-slate-800/10 text-slate-800 text-xs px-1.5 py-0.2 rounded-md font-semibold">
                    {taskCountByCat[cat.id] || 0}
                  </span>
                </button>
                
                {/* Prevent deleting default system categories for safety, or allow user delete with fallback */}
                {categories.length > 1 && (
                  <button
                    onClick={() => onDeleteCategory(cat.id)}
                    className="opacity-0 group-hover:opacity-100 hover:text-red-500 text-slate-400 p-1 transition-opacity duration-200"
                    title="刪除此專案分類"
                  >
                    <Trash2 size={14} strokeWidth={2.5} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Add Category Form */}
        <form onSubmit={handleAddCat} className="mt-2 border-t-2 border-dashed border-slate-400 pt-3 flex flex-col gap-2">
          <input
            type="text"
            placeholder="新增專案分類名稱..."
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            maxLength={12}
            className="w-full text-xs font-medium doodle-input bg-white"
          />

          {/* Color Picker */}
          <div className="flex items-center justify-between gap-1 mt-1">
            <div className="flex gap-1">
              {colorOptions.map((opt) => (
                <button
                  key={opt.class}
                  type="button"
                  onClick={() => setNewCatColor(opt.class)}
                  className={`w-4 h-4 rounded-full border border-slate-800/30 transition-transform ${opt.class} ${
                    newCatColor === opt.class ? 'scale-125 ring-2 ring-slate-800' : 'hover:scale-110'
                  }`}
                  title={opt.label}
                />
              ))}
            </div>
            
            <button
              type="submit"
              disabled={!newCatName.trim()}
              className="doodle-btn text-xs px-2 py-1 gap-0.5 bg-yellow-100 hover:bg-yellow-200 disabled:opacity-50 disabled:pointer-events-none"
            >
              <Plus size={12} strokeWidth={3} />
              <span>新增</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { Search, Plus, SlidersHorizontal, ArrowUpDown, Filter, HelpCircle } from 'lucide-react';
import TaskCard from './TaskCard';
import { sortTasks } from '../utils/helpers';
import { StickyTape } from './DoodleDecor';

export default function TaskBoard({ 
  tasks, 
  categories, 
  activeCategory, 
  activeView, 
  onAddTaskClick, 
  onToggleComplete, 
  onDeleteTask, 
  onEditTask 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [priorityFilter, setPriorityFilter] = useState('all'); // 'all' | 'high' | 'medium' | 'low'
  const [sortBy, setSortBy] = useState('dueDate'); // 'dueDate' | 'priority' | 'createdAt'

  // Get active category object
  const currentCategoryObj = categories.find(cat => cat.id === activeCategory);

  // Filter tasks based on view, category, search, and filters
  const filteredTasks = tasks.filter(task => {
    // 1. Filter by Active View (Today view)
    if (activeView === 'today') {
      const todayStr = new Date().toISOString().split('T')[0];
      if (task.dueDate !== todayStr) return false;
    }

    // 2. Filter by Category
    if (activeCategory && task.category !== activeCategory) {
      return false;
    }

    // 3. Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(query);
      const matchDesc = task.description.toLowerCase().includes(query);
      if (!matchTitle && !matchDesc) return false;
    }

    // 4. Filter by Status
    if (statusFilter === 'active' && task.completed) return false;
    if (statusFilter === 'completed' && !task.completed) return false;

    // 5. Filter by Priority
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;

    return true;
  });

  // Sort tasks
  const sortedTasks = sortTasks(filteredTasks, sortBy);

  // Stats for the active view/category
  const totalInView = sortedTasks.length;
  const completedInView = sortedTasks.filter(t => t.completed).length;

  return (
    <div className="flex-1 flex flex-col gap-6 relative min-w-0 select-none z-10">
      
      {/* 🔍 Search and Add Section */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        
        {/* Search Input Box */}
        <div className="relative w-full md:w-80 group">
          <input 
            type="text" 
            placeholder="搜尋備忘或任務..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 doodle-input bg-white font-medium"
          />
          <Search size={18} className="absolute left-3.5 top-3.5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-2.5 bg-slate-200 hover:bg-slate-300 rounded px-1.5 py-0.5 text-xs font-bold"
            >
              清除
            </button>
          )}
        </div>

        {/* ➕ Quick Add Button */}
        <button 
          onClick={() => onAddTaskClick()}
          className="w-full md:auto-width doodle-btn bg-yellow-200 hover:bg-yellow-300 px-6 py-2.5 flex items-center justify-center gap-2 text-slate-800"
        >
          <Plus size={20} strokeWidth={3} />
          <span>撕張便利貼 (新增任務)</span>
        </button>

      </div>

      {/* 📑 Notebook Page / Task List container */}
      <div 
        className="flex-1 paper-ruled doodle-border doodle-shadow-lg p-6 md:p-8 flex flex-col gap-6 relative"
        style={{
          borderRadius: '15px 225px 15px 255px/255px 15px 225px 15px',
          minHeight: '480px'
        }}
      >
        {/* Sticky Tape Decor */}
        <StickyTape rotation="2deg" className="absolute top-[-14px] left-1/4" />
        <StickyTape rotation="-1deg" className="absolute top-[-14px] right-1/4" />

        {/* Board Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b-2 border-slate-700 pb-3 gap-2">
          <div>
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              {activeView === 'today' ? (
                <>
                  <span className="marker-highlight pink px-1">☀️ 今日任務</span>
                  <span className="text-sm font-medium font-sans text-slate-500">({new Date().toLocaleDateString('zh-TW', { month: 'long', day: 'numeric', weekday: 'short' })})</span>
                </>
              ) : currentCategoryObj ? (
                <span className={`marker-highlight px-2 rounded ${currentCategoryObj.color}`}>
                  📁 {currentCategoryObj.name}
                </span>
              ) : (
                <span className="marker-highlight cyan px-1">📓 所有備忘</span>
              )}
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-sans">
              目前共顯示 {totalInView} 項任務 {totalInView > 0 && `(已完成 ${completedInView} 項)`}
            </p>
          </div>

          {/* Sorting Option */}
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-white/70 doodle-border-thin px-3 py-1.5 self-start md:self-auto">
            <ArrowUpDown size={13} />
            <span>排序依：</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none outline-none cursor-pointer text-slate-800 font-semibold"
            >
              <option value="dueDate">📆 到期日</option>
              <option value="priority">🔥 優先級</option>
              <option value="createdAt">✍️ 建立時間</option>
            </select>
          </div>
        </div>

        {/* 🎛️ Inline Filter Panel */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white/50 doodle-border-thin p-3 rounded-lg">
          
          {/* Status Filters */}
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <Filter size={12} className="text-slate-500" />
            <span className="text-slate-500 mr-1">狀態:</span>
            {[
              { id: 'all', label: '全部' },
              { id: 'active', label: '進行中' },
              { id: 'completed', label: '已完成' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-2.5 py-1 rounded transition-all ${
                  statusFilter === tab.id 
                    ? 'bg-slate-800 text-white scale-105' 
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Priority Filters */}
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <SlidersHorizontal size={12} className="text-slate-500" />
            <span className="text-slate-500 mr-1">重要度:</span>
            {[
              { id: 'all', label: '全部' },
              { id: 'high', label: '高 🔥' },
              { id: 'medium', label: '中 ⚡' },
              { id: 'low', label: '低 🌱' }
            ].map(lvl => (
              <button
                key={lvl.id}
                onClick={() => setPriorityFilter(lvl.id)}
                className={`px-2 py-0.5 rounded transition-all ${
                  priorityFilter === lvl.id 
                    ? 'bg-slate-800 text-white scale-105' 
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

        </div>

        {/* 📋 Task Cards Grid */}
        {sortedTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-max overflow-y-auto max-h-[500px] pr-1 pb-4">
            {sortedTasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                category={categories.find(c => c.id === task.category)}
                onToggleComplete={onToggleComplete}
                onDelete={onDeleteTask}
                onEdit={onEditTask}
              />
            ))}
          </div>
        ) : (
          /* 🎨 Cute Empty State Doodle */
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border-4 border-dashed border-slate-300 rounded-2xl bg-white/40 my-4 select-none">
            <svg 
              className="w-24 h-24 stroke-current text-slate-400 mb-4 animate-bounce" 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              style={{ animationDuration: '3s' }}
            >
              {/* Notebook Sketch Doodle */}
              <rect x="25" y="15" width="50" height="70" rx="4" strokeWidth="4" strokeLinecap="round" />
              <line x1="35" y1="30" x2="65" y2="30" strokeWidth="4" strokeLinecap="round" />
              <line x1="35" y1="45" x2="65" y2="45" strokeWidth="4" strokeLinecap="round" />
              <line x1="35" y1="60" x2="55" y2="60" strokeWidth="4" strokeLinecap="round" />
              <path d="M70 70 L85 85" strokeWidth="4" strokeLinecap="round" />
              <circle cx="78" cy="78" r="6" strokeWidth="4" />
            </svg>
            <h3 className="text-lg font-black text-slate-600 mb-1">
              筆記本空空的呢！📝
            </h3>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed font-sans">
              目前沒有符合篩選條件的任務。點擊右上方「撕張便利貼」按鈕，給自己新增一條目標吧！
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

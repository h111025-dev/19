import React, { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { formatDate } from './utils/helpers';
import Sidebar from './components/Sidebar';
import TaskBoard from './components/TaskBoard';
import CalendarView from './components/CalendarView';
import TaskModal from './components/TaskModal';
import { BinderRings } from './components/DoodleDecor';

// Initialize with some fun doodle default categories
const defaultCategories = [
  { id: 'cat_work', name: '工作 💼', color: 'marker-cyan' },
  { id: 'cat_life', name: '生活 🏠', color: 'marker-orange' },
  { id: 'cat_study', name: '學習 📝', color: 'marker-green' },
  { id: 'cat_creative', name: '創意 🎨', color: 'marker-purple' }
];

// Generate default dates relative to today
const getRelativeDateStr = (offsetDays) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return formatDate(date);
};

// Initialize with some default tasks
const defaultTasks = [
  {
    id: 'task_default_1',
    title: '完成塗鴉風任務管理系統 🎨',
    description: '使用 React + Vite 打造，需符合標準 React 架構，完成後要能部署到 Vercel！',
    category: 'cat_work',
    priority: 'high',
    completed: false,
    dueDate: getRelativeDateStr(0),
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'task_default_2',
    title: '買一小瓶香濃牛奶 🥛',
    description: '生活必需品，記得買低脂的喔！',
    category: 'cat_life',
    priority: 'low',
    completed: false,
    dueDate: getRelativeDateStr(0),
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  },
  {
    id: 'task_default_3',
    title: '研讀 React 渲染與性能優化 📚',
    description: '閱讀官方文檔並動手寫範例程式。',
    category: 'cat_study',
    priority: 'medium',
    completed: true,
    dueDate: getRelativeDateStr(1),
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  },
  {
    id: 'task_default_4',
    title: '手繪幾張插畫貼紙 🎨',
    description: '為了把我的筆記本貼得更漂亮！',
    category: 'cat_creative',
    priority: 'low',
    completed: false,
    dueDate: getRelativeDateStr(3),
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

export default function App() {
  const [categories, setCategories] = useLocalStorage('doodle_categories', defaultCategories);
  const [tasks, setTasks] = useLocalStorage('doodle_tasks', defaultTasks);

  // Layout states
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeView, setActiveView] = useState('all'); // 'all' | 'today' | 'calendar'
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [prefilledDate, setPrefilledDate] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  // Category CRUD
  const handleAddCategory = (newCat) => {
    setCategories([...categories, newCat]);
  };

  const handleDeleteCategory = (catId) => {
    // Delete the category
    setCategories(categories.filter(c => c.id !== catId));
    // Reset category field on affected tasks to first category
    const fallbackCat = categories.find(c => c.id !== catId)?.id || '';
    setTasks(tasks.map(t => t.category === catId ? { ...t, category: fallbackCat } : t));
    // If active category is deleted, reset filter
    if (activeCategory === catId) {
      setActiveCategory(null);
    }
  };

  // Task CRUD
  const handleSaveTask = (savedTask) => {
    const exists = tasks.some(t => t.id === savedTask.id);
    if (exists) {
      // Update
      setTasks(tasks.map(t => t.id === savedTask.id ? savedTask : t));
    } else {
      // Create
      setTasks([savedTask, ...tasks]);
    }
    setEditingTask(null);
  };

  const handleToggleComplete = (taskId) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Open Modal with prefilled options
  const handleAddTaskClick = (dateStr = '') => {
    setEditingTask(null);
    setPrefilledDate(dateStr);
    setIsModalOpen(true);
  };

  // Counts calculations
  const getTaskCountsByCategory = () => {
    const counts = { all: tasks.length };
    tasks.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return counts;
  };

  const getTodayTaskCount = () => {
    const todayStr = formatDate(new Date());
    return tasks.filter(t => t.dueDate === todayStr && !t.completed).length;
  };

  return (
    <div className="w-full min-h-screen py-8 px-4 md:px-8 max-w-7xl flex flex-col justify-center gap-6 relative font-sans">
      
      {/* Decorative desktop stuff: Coffee Stain */}
      <div className="coffee-stain bottom-8 right-8 pointer-events-none select-none opacity-40 hidden md:block" />
      
      {/* Decorative sketch: Coffee Stain 2 */}
      <div className="coffee-stain top-8 left-12 pointer-events-none select-none opacity-20 hidden md:block" />

      {/* Main Layout Grid */}
      <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center relative">
        
        {/* Left Hand: Sidebar Sticky Notes */}
        <Sidebar 
          categories={categories}
          onAddCategory={handleAddCategory}
          onDeleteCategory={handleDeleteCategory}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          activeView={activeView}
          setActiveView={setActiveView}
          taskCountByCat={getTaskCountsByCategory()}
          taskCountToday={getTodayTaskCount()}
        />

        {/* Right Hand: Main Book Container */}
        <div className="flex-1 bg-amber-50/20 rounded-2xl p-1 relative min-w-0">
          
          {/* Wire binder ring decoration to hold sidebar and main book together */}
          <div className="hidden lg:block">
            <BinderRings />
          </div>

          {/* Render Active View: List of Tasks or Calendar */}
          {activeView === 'calendar' ? (
            <CalendarView 
              tasks={tasks}
              categories={categories}
              onAddTaskClick={handleAddTaskClick}
              onEditTask={handleEditTask}
            />
          ) : (
            <TaskBoard 
              tasks={tasks}
              categories={categories}
              activeCategory={activeCategory}
              activeView={activeView}
              onAddTaskClick={handleAddTaskClick}
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
              onEditTask={handleEditTask}
            />
          )}

        </div>

      </div>

      {/* 📝 Task Entry dialog modal */}
      <TaskModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
          setPrefilledDate('');
        }}
        onSave={handleSaveTask}
        categories={categories}
        editingTask={editingTask}
        prefilledDate={prefilledDate}
      />

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Save } from 'lucide-react';

export default function TaskModal({ 
  isOpen, 
  onClose, 
  onSave, 
  categories, 
  editingTask = null,
  prefilledDate = ''
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('low');
  const [dueDate, setDueDate] = useState('');

  // Sync state if editing a task or pre-filling a date
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
      setCategory(editingTask.category || '');
      setPriority(editingTask.priority || 'low');
      setDueDate(editingTask.dueDate || '');
    } else {
      setTitle('');
      setDescription('');
      setCategory(categories[0]?.id || '');
      setPriority('low');
      setDueDate(prefilledDate || '');
    }
  }, [editingTask, isOpen, prefilledDate, categories]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      id: editingTask ? editingTask.id : 'task_' + Date.now(),
      title: title.trim(),
      description: description.trim(),
      category: category || categories[0]?.id || '',
      priority,
      dueDate: dueDate || '',
      completed: editingTask ? editingTask.completed : false,
      createdAt: editingTask ? editingTask.createdAt : new Date().toISOString()
    });
    onClose();
  };

  const priorityOptions = [
    { value: 'low', label: '🌱 輕鬆 (低)', color: 'marker-yellow' },
    { value: 'medium', label: '⚡ 一般 (中)', color: 'marker-orange' },
    { value: 'high', label: '⚠️ 緊急 (高)', color: 'marker-pink' }
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      
      {/* Modal Container */}
      <div 
        className="w-full max-w-lg bg-amber-50 doodle-border doodle-shadow-lg p-6 relative flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
        style={{
          borderRadius: '12px 255px 15px 225px/225px 15px 255px 15px'
        }}
      >
        {/* Sticky Tape Decor */}
        <div className="absolute top-[-14px] left-1/2 transform -translate-x-1/2 w-28 h-6 bg-yellow-200/50 backdrop-blur-[0.5px] rotate-1 border-l border-r border-dashed border-yellow-800/10 shadow-sm pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-slate-700 pb-2">
          <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
            <span>{editingTask ? '✍️ 更改記事備忘' : '📝 新增記事備忘'}</span>
          </h3>
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-800 transition-colors doodle-border-thin"
            title="關閉"
          >
            <X size={16} strokeWidth={3} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-semibold text-slate-700">
          
          {/* Task Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm flex items-center gap-1.5">
              <span>任務名稱 *</span>
            </label>
            <input 
              type="text" 
              placeholder="例如：去便利商店取包裹 📦"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="doodle-input bg-white text-base"
              maxLength={40}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm">備忘詳細描述 (選填)</label>
            <textarea 
              placeholder="在此寫下任務的細節、準備事項或聯絡人資訊..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="doodle-input bg-white text-sm resize-none font-sans"
              style={{
                borderRadius: '12px 15px 14px 10px / 10px 14px 12px 15px'
              }}
            />
          </div>

          {/* Category Select */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm">歸屬專案分類</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="doodle-input bg-white text-sm cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  🏷️ {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Priority Radios */}
          <div className="flex flex-col gap-2">
            <label className="text-sm">重要優先等級</label>
            <div className="grid grid-cols-3 gap-2">
              {priorityOptions.map((opt) => (
                <label 
                  key={opt.value}
                  className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-lg border-2 text-xs cursor-pointer transition-transform hover:scale-105 ${
                    priority === opt.value 
                      ? 'border-slate-800 doodle-shadow ' + opt.color 
                      : 'border-slate-300 bg-white hover:bg-slate-50'
                  }`}
                  style={{
                    borderRadius: '8px 12px 9px 11px / 11px 9px 12px 8px'
                  }}
                >
                  <input 
                    type="radio" 
                    name="priority"
                    value={opt.value}
                    checked={priority === opt.value}
                    onChange={() => setPriority(opt.value)}
                    className="sr-only" // hidden radio button, styled label
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Due Date */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm">設定到期日期 (選填)</label>
            <input 
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="doodle-input bg-white text-sm cursor-pointer font-sans"
            />
          </div>

          {/* Actions Footer */}
          <div className="flex items-center justify-end gap-3 mt-4 pt-3 border-t-2 border-dashed border-slate-300">
            <button
              type="button"
              onClick={onClose}
              className="doodle-btn text-sm px-4 py-2 bg-slate-100 hover:bg-slate-200"
            >
              取消本張
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="doodle-btn text-sm px-5 py-2 bg-yellow-200 hover:bg-yellow-300 disabled:opacity-50 disabled:pointer-events-none"
            >
              <Save size={16} strokeWidth={2.5} />
              <span>{editingTask ? '儲存修改' : '寫入筆記本'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Calendar, Edit3, Trash2, Tag, AlertTriangle } from 'lucide-react';
import { getRelativeDayText, formatDate } from '../utils/helpers';
import { PaperClip } from './DoodleDecor';

export default function TaskCard({ task, category, onToggleComplete, onDelete, onEdit }) {
  const [isCrumpling, setIsCrumpling] = useState(false);

  const priorityMeta = {
    high: { bg: 'marker-pink', label: '急迫 🔴', textColor: 'text-rose-800' },
    medium: { bg: 'marker-orange', label: '重要 🟡', textColor: 'text-amber-800' },
    low: { bg: 'marker-yellow', label: '休閒 🟢', textColor: 'text-emerald-800' }
  };

  const currentPriority = priorityMeta[task.priority] || priorityMeta.low;

  // Check if task is overdue
  const isOverdue = () => {
    if (!task.dueDate || task.completed) return false;
    const todayStr = formatDate(new Date());
    return task.dueDate < todayStr;
  };

  // Perform smooth crumple deletion animation
  const handleDeleteClick = () => {
    setIsCrumpling(true);
    setTimeout(() => {
      onDelete(task.id);
    }, 380); // matches the css keyframe animation duration
  };

  return (
    <div 
      className={`group bg-white doodle-border-thin doodle-shadow p-4 relative flex flex-col gap-3 transition-all hover:scale-[1.01] hover:-rotate-[0.5deg] ${
        task.completed ? 'task-completed bg-slate-50/80 border-slate-400' : ''
      } ${isCrumpling ? 'crumpling' : ''}`}
      style={{
        borderRadius: '8px 12px 6px 14px / 12px 8px 14px 6px'
      }}
    >
      {/* Decorative Sticky Tape or Paper Clip (High Priority gets a Paper Clip!) */}
      {task.priority === 'high' && !task.completed && (
        <PaperClip className="absolute top-[-14px] left-[15px] text-slate-700" />
      )}
      
      {/* Tape on card top for medium priority */}
      {task.priority === 'medium' && !task.completed && (
        <div className="absolute top-[-10px] left-1/3 w-14 h-4 bg-yellow-200/50 backdrop-blur-[0.5px] -rotate-3 border-l border-r border-dashed border-yellow-800/10" />
      )}

      {/* Main Row: Checkbox + Title & Actions */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <input 
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
            className="doodle-checkbox mt-0.5"
            title={task.completed ? "標記為進行中" : "標記為已完成"}
          />
          
          <div className="flex flex-col min-w-0">
            <span 
              className={`text-base font-bold text-slate-800 leading-tight truncate-two-lines ${
                task.completed ? 'task-completed-line text-slate-400' : ''
              }`}
            >
              {task.title}
            </span>
            {task.description && (
              <p className={`text-xs text-slate-500 font-sans mt-1 leading-normal ${
                task.completed ? 'line-through text-slate-400' : ''
              }`}>
                {task.description}
              </p>
            )}
          </div>
        </div>

        {/* Action buttons (hidden on normal, visible on hover or mobile) */}
        <div className="flex gap-0.5 opacity-80 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(task)}
            className="p-1 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-md transition-colors"
            title="編輯任務"
          >
            <Edit3 size={15} strokeWidth={2.5} />
          </button>
          <button 
            onClick={handleDeleteClick}
            className="p-1 text-slate-400 hover:text-red-600 hover:bg-slate-100 rounded-md transition-colors"
            title="撕掉這張任務"
          >
            <Trash2 size={15} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Footer Meta Row: Due date, Category & Priority Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 mt-auto pt-2 border-t border-dashed border-slate-300">
        
        {/* Left Side: Category and Priority Badges */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Priority Marker Badge */}
          <span 
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-800/30 transition-transform ${currentPriority.bg} ${currentPriority.textColor}`}
          >
            {currentPriority.label}
          </span>

          {/* Category Badge */}
          {category && (
            <span 
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-800/30 text-slate-800 flex items-center gap-1 ${category.color}`}
            >
              <Tag size={9} strokeWidth={3} />
              <span>{category.name}</span>
            </span>
          )}
        </div>

        {/* Right Side: Due Date Highlighter */}
        <div className="flex items-center gap-1 text-[11px] font-bold">
          <Calendar size={12} className="text-slate-500" />
          <span 
            className={`px-1.5 py-0.2 rounded border border-transparent ${
              isOverdue() 
                ? 'bg-red-200 border-red-400 text-red-700 animate-pulse' 
                : task.dueDate && !task.completed
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'text-slate-500'
            }`}
          >
            {isOverdue() && <AlertTriangle size={10} className="inline mr-0.5 text-red-700 stroke-[3]" />}
            {getRelativeDayText(task.dueDate)}
            {isOverdue() && ' (已逾期!)'}
          </span>
        </div>

      </div>

    </div>
  );
}

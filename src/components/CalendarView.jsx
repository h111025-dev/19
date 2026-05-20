import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus } from 'lucide-react';
import { getCalendarMonthGrid, formatDate, isToday } from '../utils/helpers';
import { StickyTape } from './DoodleDecor';

export default function CalendarView({ tasks, categories, onAddTaskClick, onEditTask }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-indexed

  const monthNames = [
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月'
  ];

  const daysOfWeek = ['日', '一', '二', '三', '四', '五', '六'];

  // Grid days (42 cells)
  const gridCells = getCalendarMonthGrid(year, month);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Get tasks due on a specific date (YYYY-MM-DD)
  const getTasksForDate = (dateStr) => {
    return tasks.filter(t => t.dueDate === dateStr);
  };

  return (
    <div 
      className="flex-1 paper-ruled doodle-border doodle-shadow-lg p-5 md:p-7 flex flex-col gap-5 relative min-w-0 select-none z-10"
      style={{
        borderRadius: '18px 15px 255px 12px/12px 255px 15px 18px',
        minHeight: '520px'
      }}
    >
      {/* Sticky Tape Decor */}
      <StickyTape rotation="-2deg" className="absolute top-[-14px] left-1/3" />
      <StickyTape rotation="3deg" className="absolute top-[-14px] right-1/3" />

      {/* Calendar Header */}
      <div className="flex items-center justify-between border-b-2 border-slate-700 pb-3">
        <div className="flex items-center gap-2">
          <CalendarIcon size={20} className="text-slate-800" />
          <h2 className="text-xl font-black text-slate-800">
            <span className="marker-highlight cyan px-1">{year}年 {monthNames[month]}</span>
          </h2>
        </div>

        {/* Month Navigations */}
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrevMonth}
            className="doodle-btn text-xs px-2 py-1.5 bg-white hover:bg-slate-100"
            title="上個月"
          >
            <ChevronLeft size={16} strokeWidth={3} />
          </button>
          
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="doodle-btn text-xs px-3 py-1.5 bg-rose-100 hover:bg-rose-200"
            title="回到今天"
          >
            今天
          </button>

          <button 
            onClick={handleNextMonth}
            className="doodle-btn text-xs px-2 py-1.5 bg-white hover:bg-slate-100"
            title="下個月"
          >
            <ChevronRight size={16} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Weekdays Row */}
      <div className="grid grid-cols-7 text-center font-bold text-sm text-slate-700 border-b border-slate-400 pb-1">
        {daysOfWeek.map((day, idx) => (
          <div 
            key={day} 
            className={`py-1 ${idx === 0 || idx === 6 ? 'text-red-500' : ''}`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* 🗓️ 7x6 Calendar Grid */}
      <div className="grid grid-cols-7 border-l-2 border-t-2 border-slate-800 rounded-md overflow-hidden bg-slate-800 gap-[2px]">
        {gridCells.map((cell, idx) => {
          const dayTasks = getTasksForDate(cell.dateStr);
          const cellIsToday = isToday(cell.date);
          
          return (
            <div 
              key={idx}
              className={`calendar-cell flex flex-col p-1.5 overflow-hidden transition-all ${
                !cell.isCurrentMonth ? 'inactive bg-slate-100/70 text-slate-400' : ''
              } ${cellIsToday ? 'today' : ''}`}
            >
              {/* Day Cell Header: Number + Add button */}
              <div className="flex items-center justify-between mb-1">
                <span className="cell-number text-xs font-black relative px-1 font-mono">
                  {cell.date.getDate()}
                </span>
                
                {/* Plus button to quick-add task for this date */}
                <button
                  onClick={() => onAddTaskClick(cell.dateStr)}
                  className="opacity-0 hover:opacity-100 text-slate-500 hover:text-slate-800 transition-opacity p-0.5 rounded"
                  title={`${cell.dateStr} 新增備忘...`}
                >
                  <Plus size={10} strokeWidth={4} />
                </button>
              </div>

              {/* Task list container */}
              <div className="flex-1 flex flex-col gap-1 overflow-y-auto max-h-[60px] custom-scrollbar pr-0.5">
                {dayTasks.map((task) => {
                  const cat = categories.find(c => c.id === task.category);
                  
                  return (
                    <button
                      key={task.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditTask(task);
                      }}
                      className={`w-full text-left text-[9px] font-bold px-1 py-0.5 rounded truncate border border-slate-800/10 hover:scale-105 hover:border-slate-800/40 transition-transform ${
                        task.completed 
                          ? 'bg-slate-200 text-slate-400 line-through' 
                          : cat 
                            ? cat.color 
                            : 'bg-yellow-100'
                      }`}
                      title={`${task.completed ? '[已完成] ' : ''}${task.title}`}
                    >
                      {task.title}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Tip Sticker */}
      <div className="text-[10px] text-slate-500 font-sans text-right italic flex items-center justify-end gap-1.5">
        <span>💡 小祕笈：點擊格子中的「➕」可以直接在該天新增任務；點擊小標籤可以編輯！</span>
      </div>

    </div>
  );
}

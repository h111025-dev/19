/**
 * Format Date to YYYY-MM-DD
 * @param {Date|string} date 
 * @returns {string} YYYY-MM-DD
 */
export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Check if two dates represent the same day
 * @param {Date|string} date1 
 * @param {Date|string} date2 
 * @returns {boolean}
 */
export function isSameDay(date1, date2) {
  return formatDate(date1) === formatDate(date2);
}

/**
 * Check if a date is Today
 * @param {Date|string} date 
 * @returns {boolean}
 */
export function isToday(date) {
  return formatDate(date) === formatDate(new Date());
}

/**
 * Get display text for Traditional Chinese relative days (今天, 明天, 昨天) or date string
 * @param {string} dateStr - YYYY-MM-DD
 * @returns {string} relative day text
 */
export function getRelativeDayText(dateStr) {
  if (!dateStr) return '無期限';
  const todayStr = formatDate(new Date());
  
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = formatDate(tomorrow);

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = formatDate(yesterday);

  if (dateStr === todayStr) return '今天';
  if (dateStr === tomorrowStr) return '明天';
  if (dateStr === yesterdayStr) return '昨天';

  // Format month and day: e.g. "5月20日"
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}

/**
 * Generates the full list of calendar cells for a given month
 * Generates an array of Date objects, representing a grid of 6 weeks (42 days)
 * matching the month view.
 * @param {number} year 
 * @param {number} month - 0-indexed month (0 = Jan, 11 = Dec)
 * @returns {Array<{date: Date, isCurrentMonth: boolean, dateStr: string}>}
 */
export function getCalendarMonthGrid(year, month) {
  const grid = [];
  
  // First day of current month
  const firstDayOfMonth = new Date(year, month, 1);
  // Last day of current month
  const lastDayOfMonth = new Date(year, month + 1, 0);
  
  // Day of week of the first day (0 = Sunday, 1 = Monday, etc.)
  // Let's adapt calendar to start on Monday or Sunday. Standard starting on Sunday is easiest for views.
  const startDayOfWeek = firstDayOfMonth.getDay(); 
  
  // Previous month padding days
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const day = prevMonthLastDay - i;
    const date = new Date(year, month - 1, day);
    grid.push({
      date,
      isCurrentMonth: false,
      dateStr: formatDate(date)
    });
  }
  
  // Current month days
  const totalDays = lastDayOfMonth.getDate();
  for (let i = 1; i <= totalDays; i++) {
    const date = new Date(year, month, i);
    grid.push({
      date,
      isCurrentMonth: true,
      dateStr: formatDate(date)
    });
  }
  
  // Next month padding days (up to 42 total cells for 6 complete rows)
  const remainingCells = 42 - grid.length;
  for (let i = 1; i <= remainingCells; i++) {
    const date = new Date(year, month + 1, i);
    grid.push({
      date,
      isCurrentMonth: false,
      dateStr: formatDate(date)
    });
  }
  
  return grid;
}

/**
 * Sort tasks
 * @param {Array} tasks 
 * @param {string} sortBy - 'dueDate' | 'priority' | 'createdAt'
 * @returns {Array} sorted tasks
 */
export function sortTasks(tasks, sortBy) {
  const priorityWeight = { high: 3, medium: 2, low: 1 };
  
  return [...tasks].sort((a, b) => {
    if (sortBy === 'dueDate') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (sortBy === 'priority') {
      const aWeight = priorityWeight[a.priority] || 0;
      const bWeight = priorityWeight[b.priority] || 0;
      return bWeight - aWeight; // Descending (High first)
    }
    if (sortBy === 'createdAt') {
      return new Date(b.createdAt) - new Date(a.createdAt); // Descending (Newest first)
    }
    return 0;
  });
}

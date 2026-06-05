'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, TrendingUp, Info } from 'lucide-react';

interface ActivityCell {
  date: Date;
  hours: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export default function ActivityChart() {
  const [semester, setSemester] = useState('current');
  const [hoveredCell, setHoveredCell] = useState<{
    cell: ActivityCell;
    x: number;
    y: number;
  } | null>(null);

  // Generate mock learning activity data for the last 18 weeks (126 days)
  const generateMockData = (selectedSem: string): ActivityCell[] => {
    const data: ActivityCell[] = [];
    const today = new Date();
    // Start 18 weeks ago, aligning with a Sunday
    const startDate = new Date();
    startDate.setDate(today.getDate() - 18 * 7 - today.getDay());

    const totalDays = 18 * 7;
    for (let i = 0; i < totalDays; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);

      // Generate random study hours biased towards weekdays and recent days
      const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
      let hours = 0;
      
      // Determine multiplier based on semester
      let multiplier = 1;
      let addition = 0.5;
      if (selectedSem === 'spring') {
        multiplier = 1.35;
        addition = 0.8;
      } else if (selectedSem === 'fall') {
        multiplier = 0.55;
        addition = 0.25;
      }

      // Consistent random values based on index to prevent flicker on render
      // Standard pseudorandom generator using a simple sin hash
      const seed = i + (selectedSem === 'spring' ? 100 : selectedSem === 'fall' ? 200 : 0);
      const hash = Math.abs(Math.sin(seed) * 1000) % 1;
      
      if (isWeekend) {
        hours = hash > 0.65 ? Math.round(hash * 2.2 * multiplier * 10) / 10 : 0;
      } else {
        hours = hash > 0.18 ? Math.round((hash * 3.8 * multiplier + addition) * 10) / 10 : 0;
      }

      // Assign level based on hours
      let level: 0 | 1 | 2 | 3 | 4 = 0;
      if (hours > 0 && hours <= 1) level = 1;
      else if (hours > 1 && hours <= 2.5) level = 2;
      else if (hours > 2.5 && hours <= 4) level = 3;
      else if (hours > 4) level = 4;

      data.push({ date: currentDate, hours, level });
    }
    return data;
  };

  // Memoize activity data to prevent performance lag and data flickering on hover
  const activityData = React.useMemo(() => generateMockData(semester), [semester]);

  // Columns are weeks, rows are days of the week (Sun-Sat)
  const weeks = React.useMemo(() => {
    const list: ActivityCell[][] = [];
    for (let i = 0; i < 18; i++) {
      list.push(activityData.slice(i * 7, (i + 1) * 7));
    }
    return list;
  }, [activityData]);

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Identify where month changes to render column headers
  const monthLabels = React.useMemo(() => {
    const labels: { label: string; colIndex: number }[] = [];
    let prevMonth = -1;
    weeks.forEach((week, colIdx) => {
      const month = week[0].date.getMonth();
      if (month !== prevMonth) {
        labels.push({ label: months[month], colIndex: colIdx });
        prevMonth = month;
      }
    });
    return labels;
  }, [weeks]);

  // Calculate statistics
  const totalHours = React.useMemo(() => 
    activityData.reduce((acc, curr) => acc + curr.hours, 0).toFixed(1),
    [activityData]
  );
  
  const activeDays = React.useMemo(() => 
    activityData.filter(d => d.hours > 0).length,
    [activityData]
  );
  
  const averageHours = React.useMemo(() => 
    (parseFloat(totalHours) / activeDays).toFixed(1),
    [totalHours, activeDays]
  );

  const getCellColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-zinc-900 border-zinc-950/20';
      case 1: return 'bg-indigo-950/40 border-indigo-900/10 hover:bg-indigo-900/40';
      case 2: return 'bg-indigo-900/40 border-indigo-800/20 hover:bg-indigo-800/40';
      case 3: return 'bg-indigo-700/60 border-indigo-600/30 hover:bg-indigo-600/60';
      case 4: return 'bg-indigo-500/80 border-indigo-400/40 hover:bg-indigo-400/80';
      default: return 'bg-zinc-900 border-zinc-950';
    }
  };

  const handleCellHover = (e: React.MouseEvent, cell: ActivityCell) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = e.currentTarget.parentElement?.parentElement?.getBoundingClientRect();
    
    if (parentRect) {
      setHoveredCell({
        cell,
        x: rect.left - parentRect.left + rect.width / 2,
        y: rect.top - parentRect.top - 42,
      });
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/20 backdrop-blur-sm p-6 flex flex-col h-full group hover:border-zinc-700/80 transition-colors duration-300">
      
      {/* Top Header Section */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100 flex items-center gap-1.5">
            <BarChart3 className="h-4 w-4 text-indigo-400" />
            Learning Activity Log
          </h3>
          <p className="text-[11px] text-zinc-500">Daily study metrics mapped across semesters</p>
        </div>

        {/* Filters and Stats */}
        <div className="flex items-center gap-3">
          <select 
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="text-[10px] bg-zinc-900/80 border border-zinc-800/60 text-zinc-300 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all font-medium cursor-pointer"
          >
            <option value="current">Current Semester</option>
            <option value="spring">Spring 2026</option>
            <option value="fall">Fall 2025</option>
          </select>

          {/* Total Hours Badge */}
          <div className="flex items-center gap-1 bg-zinc-900/60 border border-zinc-800/60 rounded-lg px-2.5 py-1 text-xs">
            <TrendingUp className="h-3.5 w-3.5 text-indigo-400" />
            <span className="font-semibold text-zinc-200">{totalHours} hrs</span>
          </div>
        </div>
      </div>

      {/* Grid container with responsive scroll */}
      <div className="flex-1 flex flex-col justify-end relative select-none">
        
        {/* Tooltip Overlay */}
        <AnimatePresence>
          {hoveredCell && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 5 }}
              style={{ left: hoveredCell.x, top: hoveredCell.y }}
              className="absolute -translate-x-1/2 pointer-events-none z-30 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[10px] text-zinc-200 shadow-xl flex flex-col items-center whitespace-nowrap"
            >
              <span className="font-semibold">
                {hoveredCell.cell.hours > 0 ? `${hoveredCell.cell.hours} hrs` : 'No activity'}
              </span>
              <span className="text-zinc-500 text-[9px]">
                {hoveredCell.cell.date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
              {/* Caret arrow */}
              <div className="w-1.5 h-1.5 border-r border-b border-zinc-800 bg-zinc-950 rotate-45 mt-0.5 absolute -bottom-1" />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="overflow-x-auto pb-2 scrollbar-thin">
          <div className="min-w-[480px] flex flex-col">
            
            {/* Month Labels */}
            <div className="flex text-[9px] text-zinc-500 h-4 pl-7 relative">
              {monthLabels.map((lbl, idx) => (
                <div 
                  key={idx} 
                  style={{ left: `${lbl.colIndex * 19.5 + 28}px` }} 
                  className="absolute"
                >
                  {lbl.label}
                </div>
              ))}
            </div>

            {/* Grid Body */}
            <div className="flex gap-1.5">
              
              {/* Day Labels */}
              <div className="flex flex-col justify-between text-[9px] text-zinc-600 w-6 py-0.5 select-none shrink-0">
                <span>Sun</span>
                <span>Tue</span>
                <span>Thu</span>
                <span>Sat</span>
              </div>

              {/* Columns (Weeks) */}
              <div className="flex gap-1">
                {weeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-1">
                    {week.map((cell, dayIdx) => (
                      <motion.div
                        key={dayIdx}
                        onMouseEnter={(e) => handleCellHover(e, cell)}
                        onMouseLeave={() => setHoveredCell(null)}
                        whileHover={{ scale: 1.2, zIndex: 10 }}
                        className={`w-3.5 h-3.5 rounded-sm border cursor-pointer transition-colors duration-150 ${getCellColor(cell.level)}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-between text-[10px] text-zinc-500 border-t border-zinc-900/60 pt-3">
          <div className="flex items-center gap-1.5">
            <Info className="h-3.5 w-3.5 text-zinc-600" />
            <span>Average active study session: <strong className="text-zinc-400 font-medium">{averageHours}h/day</strong></span>
          </div>
          <div className="flex items-center gap-1 select-none">
            <span>Less</span>
            <div className="w-2.5 h-2.5 rounded-sm bg-zinc-900 border border-zinc-950/20" />
            <div className="w-2.5 h-2.5 rounded-sm bg-indigo-950/40 border border-indigo-900/10" />
            <div className="w-2.5 h-2.5 rounded-sm bg-indigo-900/40 border border-indigo-800/20" />
            <div className="w-2.5 h-2.5 rounded-sm bg-indigo-700/60 border border-indigo-600/30" />
            <div className="w-2.5 h-2.5 rounded-sm bg-indigo-500/80 border border-indigo-400/40" />
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}

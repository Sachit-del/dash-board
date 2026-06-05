'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, Trophy, Calendar } from 'lucide-react';

export default function HeroCard() {
  const [greeting, setGreeting] = useState('Welcome back');
  const [streakCount, setStreakCount] = useState(7);
  const [hasClickedFlame, setHasClickedFlame] = useState(false);
  const [xpBubbles, setXpBubbles] = useState<{ id: number; text: string }[]>([]);

  useEffect(() => {
    const hrs = new Date().getHours();
    if (hrs < 12) setGreeting('Good morning');
    else if (hrs < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const triggerFlamePop = () => {
    if (hasClickedFlame) return;
    setHasClickedFlame(true);
    setStreakCount(prev => prev + 1);

    // Spawn floating streak pop-up
    const id = Date.now();
    setXpBubbles(prev => [...prev, { id, text: '+10 XP Streak Active!' }]);

    setTimeout(() => {
      setStreakCount(prev => prev - 1);
      setHasClickedFlame(false);
    }, 1200);

    setTimeout(() => {
      setXpBubbles(prev => prev.filter(b => b.id !== id));
    }, 1500);
  };

  const weekDays = [
    { day: 'Mon', completed: true },
    { day: 'Tue', completed: true },
    { day: 'Wed', completed: true },
    { day: 'Thu', completed: true },
    { day: 'Fri', completed: true },
    { day: 'Sat', completed: false },
    { day: 'Sun', completed: false },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-950 to-zinc-900/60 p-6 flex flex-col justify-between h-full group hover:border-zinc-700/80 transition-colors duration-300">
      {/* Glow Effect */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/15 transition-all duration-500" />
      
      <div className="flex flex-col md:flex-row justify-between gap-6 relative z-10">
        {/* Welcome Text */}
        <div className="space-y-2 max-w-md">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Summer Semester 2026</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-zinc-50 via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            {greeting}, Alex!
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed">
            You're doing great! You completed <span className="text-indigo-400 font-semibold">3 lessons</span> yesterday. Complete 1 more today to maintain your learning streak.
          </p>
        </div>

        {/* Streak Flame Container */}
        <div className="flex flex-col items-center justify-center bg-zinc-900/40 border border-zinc-800/60 px-5 py-4 rounded-2xl relative shrink-0 overflow-hidden select-none">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 pointer-events-none" />
          
          {/* Floating Streak XP Bubbles */}
          <AnimatePresence>
            {xpBubbles.map((bubble) => (
              <motion.div
                key={bubble.id}
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: -45, scale: 1.1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 15 }}
                className="absolute px-2.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-[8px] font-extrabold text-orange-400 pointer-events-none z-30 whitespace-nowrap"
              >
                {bubble.text}
              </motion.div>
            ))}
          </AnimatePresence>

          <motion.div
            onClick={triggerFlamePop}
            onHoverStart={() => {}}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            animate={hasClickedFlame ? {
              scale: [1, 1.25, 0.9, 1.15, 1],
              rotate: [0, -15, 15, -10, 0],
            } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="cursor-pointer relative z-10"
          >
            {/* Pulsing Flame Halo */}
            <div className="absolute inset-0 bg-orange-500/30 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 scale-90" />
            <Flame className={`h-11 w-11 transition-all ${
              hasClickedFlame 
                ? 'text-orange-400 fill-orange-400 filter drop-shadow-[0_0_12px_rgba(251,146,60,0.8)]' 
                : 'text-orange-500 fill-orange-500/80 filter drop-shadow-[0_0_6px_rgba(249,115,22,0.4)] hover:text-orange-400 hover:fill-orange-400 hover:drop-shadow-[0_0_10px_rgba(249,115,22,0.6)]'
            }`} />
          </motion.div>

          <div className="text-center mt-2.5 relative z-10">
            <div className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              {streakCount} Days
            </div>
            <span className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">Streak Count</span>
          </div>

          {/* Click me hint indicator */}
          <AnimatePresence>
            {!hasClickedFlame && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 0.7, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="text-[9px] text-orange-400/60 mt-1 pointer-events-none"
              >
                Click flame!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Week Calendar visualizer */}
      <div className="mt-6 border-t border-zinc-900/60 pt-4 flex flex-col gap-2 relative z-10">
        <div className="flex justify-between items-center text-xs">
          <span className="text-zinc-500 font-medium flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            Weekly Progress
          </span>
          <span className="text-zinc-400 font-semibold text-[11px] bg-zinc-900/60 border border-zinc-800/40 px-2 py-0.5 rounded-full">
            5 / 7 days
          </span>
        </div>
        
        <div className="grid grid-cols-7 gap-2.5">
          {weekDays.map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1">
              <span className="text-[10px] text-zinc-500 font-medium">{day.day}</span>
              <div 
                className={`w-full h-2 rounded-full relative overflow-hidden transition-all duration-300 ${
                  day.completed 
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 shadow-[0_0_8px_rgba(249,115,22,0.3)]' 
                    : 'bg-zinc-800'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

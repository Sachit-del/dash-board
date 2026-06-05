'use client';

import React from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Hourglass, 
  Sparkles, 
  Award,
  ChevronUp,
  UserCheck
} from 'lucide-react';
import HeroCard from './HeroCard';
import ActivityChart from './ActivityChart';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: 'spring', 
      stiffness: 260, 
      damping: 22 
    } 
  }
};

export default function BentoGrid() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[220px]"
    >
      {/* Tile 1: Hero & Weekly Streak Card */}
      <motion.div 
        variants={cardVariants}
        className="md:col-span-2 row-span-1"
      >
        <HeroCard />
      </motion.div>

      {/* Tile 2: Quick Stats Tile */}
      <motion.div 
        variants={cardVariants}
        className="col-span-1 row-span-1"
      >
        <QuickStats />
      </motion.div>

      {/* Tile 3: Activity Heatmap Chart */}
      <motion.div 
        variants={cardVariants}
        className="md:col-span-2 row-span-2"
      >
        <ActivityChart />
      </motion.div>

      {/* Tile 4: Leaderboard Tile */}
      <motion.div 
        variants={cardVariants}
        className="col-span-1 row-span-2"
      >
        <Leaderboard />
      </motion.div>
    </motion.div>
  );
}

/* Helper Components */

function QuickStats() {
  const [percentage, setPercentage] = React.useState(75);
  const [xpBubbles, setXpBubbles] = React.useState<{ id: number; text: string }[]>([]);

  const stats = [
    { label: 'Hours Studied', value: '184h', subtext: '+12.4h this week', icon: Hourglass, color: 'text-indigo-400' },
    { label: 'Certificates', value: '4', subtext: '2 in progress', icon: Award, color: 'text-emerald-400' },
  ];

  // Daily target variables: percentage 0 - 100
  const strokeDashoffset = 125.6 - (125.6 * Math.min(percentage, 100)) / 100;

  const addStudyMinutes = () => {
    if (percentage >= 100) return;
    setPercentage(prev => Math.min(prev + 25, 100));
    
    // Spawn floating +25 XP bubble
    const id = Date.now();
    setXpBubbles(prev => [...prev, { id, text: '+25 XP' }]);
    setTimeout(() => {
      setXpBubbles(prev => prev.filter(b => b.id !== id));
    }, 1000);
  };

  const isCompleted = percentage >= 100;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/20 backdrop-blur-sm p-6 flex items-center justify-between h-full group hover:border-zinc-700/80 transition-colors duration-300">
      
      {/* Floating XP bubble bubbles */}
      <AnimatePresence>
        {xpBubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -45, scale: 1.1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="absolute right-12 bottom-16 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[9px] font-extrabold text-emerald-400 pointer-events-none z-30"
          >
            {bubble.text}
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="flex flex-col justify-between h-full w-full">
        {/* Title */}
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-semibold text-zinc-100 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-amber-400" />
            Metrics Overview
          </h3>
          
          <button 
            disabled={isCompleted}
            onClick={addStudyMinutes}
            className={`px-2 py-1 rounded-md text-[9px] font-bold tracking-wider uppercase border transition-all ${
              isCompleted 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 cursor-not-allowed'
                : 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400 hover:bg-indigo-500/20 hover:border-indigo-500/40 cursor-pointer active:scale-95'
            }`}
          >
            {isCompleted ? 'Target Met' : '+15 Min'}
          </button>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4 mt-3">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">{stat.label}</span>
                </div>
                <div className="text-xl font-bold text-zinc-200">{stat.value}</div>
                <div className="text-[9px] text-zinc-500">{stat.subtext}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Circle Progress Tracker (Daily Study Goal) */}
      <div className="flex flex-col items-center justify-center shrink-0 ml-4 relative bg-white/[0.02] border border-white/[0.04] p-4 rounded-2xl select-none">
        <svg className="w-16 h-16 transform -rotate-90">
          <defs>
            <linearGradient id="indigoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isCompleted ? "#10b981" : "#a78bfa"} />
              <stop offset="100%" stopColor={isCompleted ? "#059669" : "#6366f1"} />
            </linearGradient>
          </defs>
          {/* Track circle */}
          <circle
            cx="32"
            cy="32"
            r="20"
            className="stroke-zinc-800/40 fill-none"
            strokeWidth="3.5"
          />
          {/* Animated progress circle */}
          <motion.circle
            cx="32"
            cy="32"
            r="20"
            stroke="url(#indigoGradient)"
            className="fill-none"
            strokeWidth="3.5"
            strokeDasharray="125.6"
            animate={{ strokeDashoffset }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            strokeLinecap="round"
          />
        </svg>

        {/* Text inside circle */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
          <span className={`text-xs font-bold transition-colors duration-300 ${isCompleted ? 'text-emerald-400' : 'text-zinc-100'}`}>
            {percentage}%
          </span>
          <span className="text-[8px] text-zinc-500 uppercase tracking-widest -mt-0.5">Goal</span>
        </div>
      </div>
    </div>
  );
}

function Leaderboard() {
  const students = [
    { name: 'Alex Mercer', xp: '4,820 XP', rank: 1, isMe: true, change: 'up' },
    { name: 'Sarah Connor', xp: '4,610 XP', rank: 2, isMe: false, change: 'none' },
    { name: 'Marcus Aurelius', xp: '4,200 XP', rank: 3, isMe: false, change: 'down' },
    { name: 'Jane Doe', xp: '3,950 XP', rank: 4, isMe: false, change: 'up' },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/20 backdrop-blur-sm p-5 flex flex-col h-full group hover:border-zinc-700/80 transition-colors duration-300">
      
      {/* Title */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-zinc-100 flex items-center gap-1.5">
          <Trophy className="h-4 w-4 text-amber-500" />
          Weekly Leaderboard
        </h3>
        <p className="text-[11px] text-zinc-500">Global rankings by lesson experience XP</p>
      </div>

      {/* List items */}
      <div className="flex-1 flex flex-col justify-between gap-2.5">
        {students.map((student) => (
          <div
            key={student.rank}
            className={`flex items-center justify-between p-2.5 rounded-xl border transition-colors select-none ${
              student.isMe 
                ? 'bg-indigo-500/5 border-indigo-500/25 text-indigo-200 shadow-[0_0_15px_rgba(99,102,241,0.03)]' 
                : 'bg-white/[0.01] border-white/[0.02] text-zinc-400 hover:bg-white/[0.03] hover:border-white/[0.06]'
            }`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              {/* Rank indicator */}
              <span className={`text-xs font-extrabold w-4 text-center ${
                student.rank === 1 ? 'text-amber-500' : student.rank === 2 ? 'text-zinc-400' : 'text-zinc-500'
              }`}>
                #{student.rank}
              </span>

              {/* Avatar placeholder */}
              <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                student.isMe 
                  ? 'bg-gradient-to-tr from-indigo-500 to-violet-500 text-white' 
                  : 'bg-zinc-800 text-zinc-400'
              }`}>
                {student.isMe ? <UserCheck className="h-3.5 w-3.5" /> : student.name.split(' ').map(n => n[0]).join('')}
              </div>

              {/* Name */}
              <span className={`text-xs truncate font-medium ${student.isMe ? 'text-zinc-100 font-semibold' : 'text-zinc-300'}`}>
                {student.name}
              </span>
            </div>

            {/* XP and Rank Change indicator */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-bold text-zinc-400">{student.xp}</span>
              {student.change === 'up' && <ChevronUp className="h-3.5 w-3.5 text-emerald-400 shrink-0" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

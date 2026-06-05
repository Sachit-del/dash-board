'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Database, 
  Sparkles, 
  Palette, 
  ArrowUpRight,
  BookOpen
} from 'lucide-react';
import { Course } from '@/lib/supabase';

// Map icon strings to React component elements
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  terminal: Terminal,
  database: Database,
  sparkles: Sparkles,
  palette: Palette,
};

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const IconComponent = ICON_MAP[course.icon_name] || BookOpen;

  // Pick color themes based on the course icon or index
  const themeStyles = (() => {
    switch (course.icon_name) {
      case 'terminal':
        return {
          glowClass: 'glow-card-indigo',
          iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          barColor: 'bg-gradient-to-r from-indigo-600 to-indigo-400',
          gradientBg: 'from-indigo-500/5 to-transparent',
        };
      case 'database':
        return {
          glowClass: 'glow-card-emerald',
          iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          barColor: 'bg-gradient-to-r from-emerald-600 to-emerald-400',
          gradientBg: 'from-emerald-500/5 to-transparent',
        };
      case 'sparkles':
        return {
          glowClass: 'glow-card-violet',
          iconBg: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
          barColor: 'bg-gradient-to-r from-violet-600 to-violet-400',
          gradientBg: 'from-violet-500/5 to-transparent',
        };
      case 'palette':
        return {
          glowClass: 'glow-card-amber',
          iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          barColor: 'bg-gradient-to-r from-amber-600 to-amber-400',
          gradientBg: 'from-amber-500/5 to-transparent',
        };
      default:
        return {
          glowClass: 'glow-card-indigo',
          iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          barColor: 'bg-gradient-to-r from-indigo-600 to-indigo-400',
          gradientBg: 'from-indigo-500/5 to-transparent',
        };
    }
  })();

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/20 backdrop-blur-sm p-5 h-44 flex flex-col justify-between group hover:border-zinc-700/60 hover:bg-zinc-900/10 transition-colors duration-300 ${themeStyles.glowClass}`}
    >
      {/* Background Gradient mesh overlay */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${themeStyles.gradientBg} blur-xl rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-500 -z-10`} />

      <div className="flex justify-between items-start">
        {/* Course icon */}
        <div className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${themeStyles.iconBg}`}>
          <IconComponent className="h-5 w-5" />
        </div>

        {/* Go button indicator */}
        <button className="h-7 w-7 rounded-full bg-zinc-900/60 border border-zinc-800/40 text-zinc-400 group-hover:text-zinc-200 group-hover:bg-zinc-800/80 flex items-center justify-center transition-all duration-300">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Title & Info */}
      <div className="space-y-1 mt-4">
        <h3 className="text-sm font-semibold text-zinc-100 line-clamp-1 group-hover:text-white transition-colors">
          {course.title}
        </h3>
        <p className="text-[11px] text-zinc-500">
          Created: {new Date(course.created_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
        </p>
      </div>

      {/* Progress tracking */}
      <div className="space-y-1.5 w-full mt-2">
        <div className="flex justify-between items-center text-[10px] text-zinc-400 font-medium">
          <span>Course progress</span>
          <span className="text-zinc-200">{course.progress}%</span>
        </div>

        {/* Outer bar */}
        <div className="w-full h-1.5 bg-zinc-900/80 rounded-full overflow-hidden border border-zinc-900/50">
          {/* Inner animated bar */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 1.2, delay: 0.15 + (index * 0.1), ease: [0.25, 1, 0.5, 1] }}
            className={`h-full rounded-full ${themeStyles.barColor}`}
          />
        </div>
      </div>
    </motion.div>
  );
}

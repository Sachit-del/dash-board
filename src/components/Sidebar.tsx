'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart3, 
  Flame, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  GraduationCap,
  User
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  // Monitor window resize to determine layout styles
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      // Auto collapse on tablet view sizes
      if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        setIsCollapsed(true);
      } else if (window.innerWidth >= 1024) {
        setIsCollapsed(false);
      }
    };
    
    handleResize(); // run initially
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'analytics', label: 'Activity Logs', icon: BarChart3 },
    { id: 'streak', label: 'Daily Streak', icon: Flame },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Mobile navigation rendering
  if (isMobile) {
    return (
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-zinc-950/90 backdrop-blur-md border-t border-zinc-900/60 z-50 px-6 flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative p-2.5 rounded-xl flex flex-col items-center justify-center text-zinc-400 focus:outline-none"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabMobileBackground"
                  className="absolute inset-0 bg-indigo-500/10 rounded-xl"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              <Icon 
                className={`h-5 w-5 transition-colors relative z-10 ${
                  isActive ? 'text-indigo-400' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              />
              <span className={`text-[10px] mt-0.5 relative z-10 transition-colors ${
                isActive ? 'text-indigo-400 font-medium' : 'text-zinc-500'
              }`}>
                {item.id === 'dashboard' ? 'Home' : item.label.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </nav>
    );
  }

  // Desktop / Tablet Sidebar rendering
  return (
    <aside 
      className={`hidden md:flex flex-col border-r border-zinc-900/80 bg-zinc-950/20 backdrop-blur-lg shrink-0 h-screen sticky top-0 z-40 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-60'
      }`}
    >
      {/* Upper Logo / Banner */}
      <div className="flex items-center justify-between p-6 border-b border-zinc-900/50">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 shrink-0">
            <GraduationCap className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-md font-semibold bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent truncate"
            >
              Aether Learn
            </motion.span>
          )}
        </div>

        {/* Collapse Button (Only on large screens) */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex h-6 w-6 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors focus:outline-none shrink-0"
        >
          {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              onMouseEnter={() => setHoveredTab(item.id)}
              onMouseLeave={() => setHoveredTab(null)}
              className={`relative w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-zinc-400 hover:text-zinc-100 focus:outline-none transition-colors group ${
                isActive ? 'text-zinc-100 font-medium' : ''
              }`}
            >
              {/* Highlight background active pill */}
              {isActive && (
                <motion.div
                  layoutId="activeTabBackground"
                  className="absolute inset-0 bg-indigo-500/10 rounded-xl border border-indigo-500/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}

              {/* Hover pill */}
              <AnimatePresence>
                {hoveredTab === item.id && !isActive && (
                  <motion.div
                    layoutId="hoverTabBackground"
                    className="absolute inset-0 bg-zinc-900/40 rounded-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  />
                )}
              </AnimatePresence>

              <Icon 
                className={`h-5 w-5 shrink-0 transition-colors relative z-10 ${
                  isActive ? 'text-indigo-400' : 'text-zinc-400 group-hover:text-zinc-200'
                }`}
              />
              {!isCollapsed && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm relative z-10 truncate"
                >
                  {item.label}
                </motion.span>
              )}

              {/* Active sidebar indicator bar */}
              {isActive && (
                <motion.div
                  layoutId="activeLeftIndicator"
                  className="absolute left-0 w-1 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-r-md"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* User profile section at bottom */}
      <div className="p-4 border-t border-zinc-900/50">
        <div className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl bg-zinc-900/20 border border-zinc-900/40 overflow-hidden">
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white shrink-0 font-bold text-sm shadow-md">
            <User className="h-4.5 w-4.5" />
          </div>
          {!isCollapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col text-left overflow-hidden"
            >
              <span className="text-xs font-semibold text-zinc-200 truncate">Alex Mercer</span>
              <span className="text-[10px] text-zinc-500 truncate">Pro Plan Member</span>
            </motion.div>
          )}
        </div>
      </div>
    </aside>
  );
}

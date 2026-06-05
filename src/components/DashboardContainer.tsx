'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  Terminal, 
  Settings, 
  Database,
  Flame,
  Info,
  CheckCircle,
  HelpCircle,
  Copy,
  ExternalLink
} from 'lucide-react';
import { Course } from '@/lib/supabase';
import Sidebar from './Sidebar';
import BentoGrid from './BentoGrid';
import CourseCard from './CourseCard';
import ActivityChart from './ActivityChart';

interface DashboardContainerProps {
  initialCourses: Course[];
  isFallback: boolean;
  fetchError: string | null;
}

export default function DashboardContainer({ 
  initialCourses, 
  isFallback, 
  fetchError 
}: DashboardContainerProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [showSqlHelp, setShowSqlHelp] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const sqlSeedCode = `create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

insert into public.courses (title, progress, icon_name) values
  ('Next.js Production Architecture', 78, 'terminal'),
  ('Advanced PostgreSQL & Supabase', 42, 'database'),
  ('Framer Motion Masterclass', 90, 'sparkles'),
  ('Figma to Clean Tailwind Code', 15, 'palette');`;

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(sqlSeedCode);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const getPageHeader = () => {
    switch (activeTab) {
      case 'dashboard':
        return { title: 'Student Dashboard', desc: 'Welcome back, Alex. Keep track of your courses and daily statistics.' };
      case 'courses':
        return { title: 'My Enrolled Courses', desc: 'Manage your active classes and view progress details.' };
      case 'analytics':
        return { title: 'Activity Insights', desc: 'Inspect your active learning times and weekly commit logs.' };
      case 'streak':
        return { title: 'Streak Statistics', desc: 'Detailed view of your continuous learning momentum.' };
      case 'settings':
        return { title: 'Dashboard Settings', desc: 'Manage developer integrations and verify API configurations.' };
      default:
        return { title: 'Student Dashboard', desc: 'Dashboard overview.' };
    }
  };

  const headerInfo = getPageHeader();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#09090b] text-zinc-100 relative">
      {/* Background Grid & Mesh Gradients */}
      <div className="bg-dashboard-grid" />
      <div className="bg-mesh" />

      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-[1400px] mx-auto w-full pb-24 md:pb-8">
        
        {/* Connection Mode Warning Banner */}
        {isFallback && activeTab === 'dashboard' && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-amber-200/90 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-amber-400">Mock Fallback Mode Enabled:</span> Supabase keys are unconfigured or database could not be reached. Local fallback data is being loaded.
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('settings')}
              className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 text-[10px] font-semibold transition-colors uppercase tracking-wider shrink-0 w-fit"
            >
              Set up Supabase
            </button>
          </motion.div>
        )}

        {/* Dynamic Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">{headerInfo.title}</h2>
            <p className="text-xs text-zinc-400">{headerInfo.desc}</p>
          </div>
          
          {/* Action badge */}
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Active Session</span>
          </div>
        </div>

        {/* Tab Content Router */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {activeTab === 'dashboard' && (
              <div className="space-y-10">
                {/* Bento Grid */}
                <BentoGrid />

                {/* Secondary Courses Grid */}
                <div>
                  <h3 className="text-md font-semibold text-zinc-200 mb-5 flex items-center gap-2">
                    <Terminal className="h-4.5 w-4.5 text-indigo-400" />
                    Courses in Progress
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {courses.map((course, idx) => (
                      <CourseCard key={course.id} course={course} index={idx} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {courses.map((course, idx) => (
                  <CourseCard key={course.id} course={course} index={idx} />
                ))}
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <ActivityChart />
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/20 p-6 space-y-4">
                  <h3 className="text-sm font-semibold text-zinc-200">Study Insights</h3>
                  <div className="space-y-4 text-xs text-zinc-400">
                    <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-900/60">
                      <span className="font-semibold text-zinc-300 block mb-1">🔥 Top Category</span>
                      You spent most time learning <strong className="text-indigo-400">Next.js Development</strong> (84.5 hours total).
                    </div>
                    <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-900/60">
                      <span className="font-semibold text-zinc-300 block mb-1">📈 Momentum Peak</span>
                      Wednesdays are your most active days. You typically study between <strong className="text-indigo-400">8:00 PM and 10:00 PM</strong>.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'streak' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/20 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-200 mb-2">Daily Streak Overview</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Your streak tracks consecutive days you log into the platform and complete at least one course sub-topic. Keep the heat!
                    </p>
                  </div>
                  <div className="flex items-center gap-4 bg-zinc-900/40 border border-zinc-800/60 p-4 rounded-xl mt-6">
                    <div className="h-12 w-12 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                      <Flame className="h-6 w-6 fill-orange-500/20" />
                    </div>
                    <div>
                      <span className="text-lg font-bold text-zinc-100 block">7 Days Consistent</span>
                      <span className="text-[10px] text-zinc-500">Record Streak: 14 Days</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="max-w-2xl space-y-6">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/20 p-6 space-y-6">
                  <h3 className="text-md font-semibold text-zinc-200 flex items-center gap-2">
                    <Database className="h-4.5 w-4.5 text-indigo-400" />
                    Supabase Configuration Status
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-zinc-900/30 border border-zinc-900">
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-400">Database Status:</span>
                        {isFallback ? (
                          <span className="text-amber-400 font-semibold flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                            Offline / Unconfigured
                          </span>
                        ) : (
                          <span className="text-emerald-400 font-semibold flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Connected & Live
                          </span>
                        )}
                      </div>
                      {fetchError && <span className="text-[10px] text-red-400 truncate max-w-[200px]">{fetchError}</span>}
                    </div>

                    <div className="space-y-2.5">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Environment Variables</label>
                      <div className="space-y-2 text-xs font-mono">
                        <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-lg flex items-center justify-between overflow-x-auto">
                          <span className="text-zinc-500 shrink-0">NEXT_PUBLIC_SUPABASE_URL = </span>
                          <span className="text-zinc-300 ml-2 truncate">
                            {process.env.NEXT_PUBLIC_SUPABASE_URL || '<NOT_SET>'}
                          </span>
                        </div>
                        <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-lg flex items-center justify-between overflow-x-auto">
                          <span className="text-zinc-500 shrink-0">NEXT_PUBLIC_SUPABASE_ANON_KEY = </span>
                          <span className="text-zinc-300 ml-2 truncate">
                            {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '••••••••••••••••' : '<NOT_SET>'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {isFallback && (
                    <div className="space-y-4 pt-4 border-t border-zinc-900">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1">
                          <Info className="h-4 w-4 text-amber-500" />
                          How to configure Supabase database?
                        </span>
                        <button
                          onClick={() => setShowSqlHelp(!showSqlHelp)}
                          className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                        >
                          {showSqlHelp ? 'Hide SQL Script' : 'Show SQL Script'}
                        </button>
                      </div>

                      <p className="text-xs text-zinc-400 leading-relaxed">
                        To fetch live data, create a `.env.local` file in your project root folder and paste your Supabase configuration keys:
                      </p>
                      
                      <pre className="p-3 rounded-lg bg-zinc-950 border border-zinc-900 text-[10px] font-mono text-zinc-300 overflow-x-auto select-all">
{`NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key`}
                      </pre>

                      {showSqlHelp && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="space-y-2 pt-2"
                        >
                          <div className="flex justify-between items-center text-[10px] text-zinc-500 uppercase tracking-widest">
                            <span>SQL Seed Query</span>
                            <button
                              onClick={copySqlToClipboard}
                              className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 lowercase"
                            >
                              {copiedSql ? (
                                <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                                  <CheckCircle className="h-3 w-3" /> copied!
                                </span>
                              ) : (
                                <span className="flex items-center gap-1">
                                  <Copy className="h-3 w-3" /> copy SQL
                                </span>
                              )}
                            </button>
                          </div>
                          <pre className="p-3 rounded-lg bg-zinc-950 border border-zinc-900 text-[10px] font-mono text-zinc-400 overflow-x-auto">
                            {sqlSeedCode}
                          </pre>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

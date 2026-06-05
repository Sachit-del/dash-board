import React from 'react';

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`animate-pulse-fast rounded-md bg-zinc-900/60 border border-zinc-800/40 ${className}`}
      {...props}
    />
  );
}

export default function DashboardSkeleton() {
  return (
    <div className="flex min-h-screen bg-[#030303] text-zinc-100">
      {/* Sidebar Skeleton */}
      <aside className="hidden md:flex flex-col w-[72px] lg:w-[240px] border-r border-zinc-900 p-4 shrink-0 h-screen sticky top-0 justify-between">
        <div className="space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-3 px-2 py-1">
            <Skeleton className="h-8 w-8 rounded-lg shrink-0" />
            <Skeleton className="h-4 w-28 hidden lg:block" />
          </div>
          {/* Nav Items */}
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-3 px-2 py-2">
                <Skeleton className="h-6 w-6 rounded shrink-0" />
                <Skeleton className="h-4 w-24 hidden lg:block" />
              </div>
            ))}
          </div>
        </div>
        {/* User profile */}
        <div className="flex items-center gap-3 px-2 py-2 border-t border-zinc-900/60 pt-4">
          <Skeleton className="h-9 w-9 rounded-full shrink-0" />
          <Skeleton className="h-4 w-20 hidden lg:block" />
        </div>
      </aside>

      {/* Main Content Skeleton */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-[1400px] mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-36 rounded-lg" />
        </div>

        {/* Bento Grid layout matching the dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[160px]">
          {/* Hero Tile: row-span-1, col-span-2 (desktop) */}
          <div className="md:col-span-2 row-span-1 rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between">
            <div className="space-y-2">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-48" />
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-1">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
              <Skeleton className="h-6 w-20" />
            </div>
          </div>

          {/* Mini Streak Tile: row-span-1, col-span-1 */}
          <div className="row-span-1 rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between">
            <Skeleton className="h-4 w-20" />
            <div className="flex items-end justify-between">
              <Skeleton className="h-10 w-16" />
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-5 w-5 rounded-full" />
                ))}
              </div>
            </div>
          </div>

          {/* Activity Chart Tile: row-span-2, col-span-2 */}
          <div className="md:col-span-2 row-span-2 rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between">
            <div>
              <Skeleton className="h-5 w-32 mb-2" />
              <Skeleton className="h-3 w-56" />
            </div>
            <div className="flex-1 flex items-center justify-between gap-2 py-4">
              <Skeleton className="h-full w-full rounded-lg" />
            </div>
          </div>

          {/* Stats Tile: row-span-1, col-span-1 */}
          <div className="row-span-1 rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-5 rounded shrink-0" />
            </div>
            <div className="space-y-1">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-3.5 w-32" />
            </div>
          </div>

          {/* Leaderboard Tile: row-span-1, col-span-1 */}
          <div className="row-span-1 rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-5 rounded shrink-0" />
            </div>
            <div className="space-y-1">
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3.5 w-28" />
            </div>
          </div>
        </div>

        {/* Course Cards header */}
        <div className="mt-10 mb-6">
          <Skeleton className="h-6 w-40" />
        </div>

        {/* Course cards grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-5 h-44 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <Skeleton className="h-5 w-12 rounded-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <Skeleton className="h-3 w-10" />
                  <Skeleton className="h-3 w-6" />
                </div>
                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

import { Suspense } from 'react';
import DashboardContainer from '@/components/DashboardContainer';
import DashboardSkeleton from '@/components/SkeletonLoader';
import { getCourses } from '@/lib/supabase';

// Disable caching to demonstrate skeleton loading state on refresh
export const revalidate = 0;

async function DashboardLoader() {
  const { data, isFallback, error } = await getCourses();
  return (
    <DashboardContainer 
      initialCourses={data} 
      isFallback={isFallback} 
      fetchError={error} 
    />
  );
}

export default function Home() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardLoader />
    </Suspense>
  );
}

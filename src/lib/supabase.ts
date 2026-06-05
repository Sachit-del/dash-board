import { createClient } from '@supabase/supabase-js';

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Only initialize Supabase if URL and Key are provided
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// Mock data to fall back to when Supabase is not configured or fails
export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Next.js Production Architecture',
    progress: 78,
    icon_name: 'terminal',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Advanced PostgreSQL & Supabase',
    progress: 42,
    icon_name: 'database',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Framer Motion Masterclass',
    progress: 90,
    icon_name: 'sparkles',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Figma to Clean Tailwind Code',
    progress: 15,
    icon_name: 'palette',
    created_at: new Date().toISOString(),
  },
];

export async function getCourses(): Promise<{ data: Course[]; isFallback: boolean; error: any }> {
  // Simulate database latency of 1 second to showcase the pulsing loading state
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (!supabase) {
    console.warn('Supabase URL or Anon Key missing. Falling back to local mock data.');
    return { data: MOCK_COURSES, isFallback: true, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching from Supabase, falling back to mock data:', error.message);
      return { data: MOCK_COURSES, isFallback: true, error: error.message };
    }

    if (!data || data.length === 0) {
      // If table is empty, return the mock data so something is visible
      console.log('Supabase table is empty. Returning seed mock data.');
      return { data: MOCK_COURSES, isFallback: false, error: null };
    }

    return { data: data as Course[], isFallback: false, error: null };
  } catch (err: any) {
    console.error('Failed to fetch courses from Supabase. Falling back to mock data.', err);
    return { data: MOCK_COURSES, isFallback: true, error: err.message || String(err) };
  }
}

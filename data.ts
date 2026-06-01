import type { Course, StudentProfile, ActivityDay } from '@/types';

export async function getCourses(): Promise<Course[]> {
  // In production, replace with Supabase query
  return [
    {
      id: '1',
      title: 'Electric Circuits',
      description: 'Fundamentals of AC/DC circuits, Kirchhoff laws, and network theorems.',
      progress: 72,
      total_lessons: 24,
      completed_lessons: 17,
      icon: 'Zap',
      color: '#f59e0b',
      category: 'Electronics',
      last_accessed: '2024-06-01',
    },
    {
      id: '2',
      title: 'Digital Electronics',
      description: 'Logic gates, Boolean algebra, flip-flops, and sequential circuits.',
      progress: 45,
      total_lessons: 18,
      completed_lessons: 8,
      icon: 'Cpu',
      color: '#6366f1',
      category: 'Electronics',
      last_accessed: '2024-05-30',
    },
    {
      id: '3',
      title: 'Signals & Systems',
      description: 'Fourier transforms, Laplace transforms, and system analysis.',
      progress: 30,
      total_lessons: 20,
      completed_lessons: 6,
      icon: 'Activity',
      color: '#10b981',
      category: 'Communication',
      last_accessed: '2024-05-28',
    },
    {
      id: '4',
      title: 'Electromagnetic Theory',
      description: "Maxwell's equations, wave propagation, and antenna fundamentals.",
      progress: 10,
      total_lessons: 22,
      completed_lessons: 2,
      icon: 'Radio',
      color: '#ef4444',
      category: 'Physics',
      last_accessed: '2024-05-25',
    },
  ];
}

export function getMockProfile(): StudentProfile {
  return {
    id: '1',
    name: 'Kalainesan',
    streak: 12,
    xp: 4850,
    level: 8,
    courses_completed: 3,
    total_study_hours: 142,
    rank: 'Circuit Wizard',
  };
}

export function getMockActivity(): ActivityDay[] {
  const days: ActivityDay[] = [];
  const now = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const date = d.toISOString().split('T')[0];
    const rand = Math.random();
    const count = rand > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0;
    days.push({ date, count });
  }
  return days;
}

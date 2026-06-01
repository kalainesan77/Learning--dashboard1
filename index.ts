export interface Course {
  id: string;
  title: string;
  description: string;
  progress: number; // 0-100
  total_lessons: number;
  completed_lessons: number;
  icon: string; // Lucide icon name
  color: string; // tailwind bg class or hex
  category: string;
  last_accessed?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  avatar_url?: string;
  streak: number;
  xp: number;
  level: number;
  courses_completed: number;
  total_study_hours: number;
  rank: string;
}

export interface ActivityDay {
  date: string; // YYYY-MM-DD
  count: number; // 0-4 intensity
}

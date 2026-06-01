-- Create courses table
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  progress integer default 0,
  total_lessons integer default 0,
  completed_lessons integer default 0,
  icon text default 'BookOpen',
  color text default '#4ade80',
  category text,
  last_accessed timestamptz,
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.courses enable row level security;
create policy "Public read" on public.courses for select using (true);

-- Seed 4 courses
insert into public.courses (title, description, progress, total_lessons, completed_lessons, icon, color, category)
values
  ('Electric Circuits', 'Fundamentals of AC/DC circuits, Kirchhoff laws, and network theorems.', 72, 24, 17, 'Zap', '#f59e0b', 'Electronics'),
  ('Digital Electronics', 'Logic gates, Boolean algebra, flip-flops, and sequential circuits.', 45, 18, 8, 'Cpu', '#6366f1', 'Electronics'),
  ('Signals & Systems', 'Fourier transforms, Laplace transforms, and system analysis.', 30, 20, 6, 'Activity', '#10b981', 'Communication'),
  ('Electromagnetic Theory', 'Maxwell''s equations, wave propagation, and antenna fundamentals.', 10, 22, 2, 'Radio', '#ef4444', 'Physics');

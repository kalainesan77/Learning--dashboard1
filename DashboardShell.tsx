'use client';
import type { Course, StudentProfile, ActivityDay } from '@/types';
import Sidebar from '@/components/sidebar/Sidebar';
import MobileNav from '@/components/sidebar/MobileNav';
import HeroTile from '@/components/tiles/HeroTile';
import StatsTile from '@/components/tiles/StatsTile';
import QuickActionsTile from '@/components/tiles/QuickActionsTile';
import CourseGrid from '@/components/tiles/CourseGrid';
import ActivityTile from '@/components/tiles/ActivityTile';

interface Props {
  courses: Course[];
  profile: StudentProfile;
  activity: ActivityDay[];
}

export default function DashboardShell({ courses, profile, activity }: Props) {
  return (
    <div className="flex min-h-screen bg-[var(--bg)]">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[var(--bg)]/80 backdrop-blur-xl border-b border-[var(--border)]">
          <h1 className="font-syne font-bold text-base text-[var(--text)]">Dashboard</h1>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] flex items-center justify-center text-black font-syne font-bold text-sm">
              {profile.name.charAt(0)}
            </div>
          </div>
        </div>

        {/* Bento grid */}
        <div className="flex-1 p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {/* Row 1: Hero (2 cols) + Stats (1 col) */}
            <HeroTile profile={profile} />
            <StatsTile profile={profile} />

            {/* Row 2: CourseGrid (2 cols) + QuickActions (1 col) */}
            <CourseGrid courses={courses} />
            <QuickActionsTile />

            {/* Row 3: Activity (full width) */}
            <ActivityTile activity={activity} />
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}

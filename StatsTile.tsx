'use client';
import { motion } from 'framer-motion';
import { Clock, BookMarked, GraduationCap, TrendingUp } from 'lucide-react';
import type { StudentProfile } from '@/types';
import BentoTile from '@/components/ui/BentoTile';

const statConfig = [
  { key: 'total_study_hours', label: 'Study Hours', icon: Clock, suffix: 'h', color: '#818cf8' },
  { key: 'courses_completed', label: 'Completed', icon: GraduationCap, suffix: '', color: '#4ade80' },
  { key: 'streak', label: 'Day Streak', icon: TrendingUp, suffix: 'd', color: '#fb923c' },
  { key: 'level', label: 'Level', icon: BookMarked, suffix: '', color: '#fbbf24' },
] as const;

export default function StatsTile({ profile }: { profile: StudentProfile }) {
  return (
    <BentoTile delay={0.05} className="p-5">
      <h2 className="font-syne font-semibold text-sm text-[var(--muted)] uppercase tracking-widest mb-4">
        Stats
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {statConfig.map(({ key, label, icon: Icon, suffix, color }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="flex flex-col gap-2 p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]"
          >
            <Icon size={15} style={{ color }} />
            <div>
              <p className="font-syne font-bold text-xl text-[var(--text)] leading-none">
                {profile[key]}{suffix}
              </p>
              <p className="text-[11px] text-[var(--muted)] mt-0.5">{label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </BentoTile>
  );
}

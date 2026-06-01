'use client';
import { motion } from 'framer-motion';
import { Flame, Star } from 'lucide-react';
import type { StudentProfile } from '@/types';
import BentoTile from '@/components/ui/BentoTile';

export default function HeroTile({ profile }: { profile: StudentProfile }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <BentoTile delay={0} className="col-span-2 p-6 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[var(--accent)] opacity-[0.06] blur-3xl pointer-events-none" />

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-[var(--muted)] text-sm font-medium mb-1">{greeting},</p>
          <h1 className="font-syne font-extrabold text-2xl md:text-3xl text-[var(--text)] truncate">
            {profile.name} 👋
          </h1>
          <p className="text-[var(--text-2)] text-sm mt-2">
            Level {profile.level} · <span className="text-[var(--accent-2)]">{profile.rank}</span>
          </p>
        </div>

        <div className="flex gap-3 shrink-0">
          {/* Streak */}
          <div className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
            <Flame size={18} className="text-orange-400" />
            <span className="font-syne font-bold text-lg leading-none text-[var(--text)]">{profile.streak}</span>
            <span className="text-[10px] text-[var(--muted)] uppercase tracking-wide">Streak</span>
          </div>

          {/* XP */}
          <div className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
            <Star size={18} className="text-[var(--accent-amber)]" />
            <span className="font-syne font-bold text-lg leading-none text-[var(--text)]">
              {(profile.xp / 1000).toFixed(1)}k
            </span>
            <span className="text-[10px] text-[var(--muted)] uppercase tracking-wide">XP</span>
          </div>
        </div>
      </div>

      {/* XP Progress */}
      <div className="mt-5">
        <div className="flex justify-between text-xs text-[var(--muted)] mb-2">
          <span>Level {profile.level}</span>
          <span>{profile.xp} / {(profile.level + 1) * 1000} XP</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-[var(--surface-2)] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-[var(--accent)]"
            initial={{ width: 0 }}
            animate={{ width: `${(profile.xp % 1000) / 10}%` }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          />
        </div>
      </div>
    </BentoTile>
  );
}

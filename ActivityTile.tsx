'use client';
import { motion } from 'framer-motion';
import type { ActivityDay } from '@/types';
import BentoTile from '@/components/ui/BentoTile';

const INTENSITY = [
  'bg-[var(--surface-2)]',
  'bg-[#166534]',
  'bg-[#15803d]',
  'bg-[#22c55e]',
  'bg-[#4ade80]',
];

function getWeeks(days: ActivityDay[]) {
  const weeks: ActivityDay[][] = [];
  let week: ActivityDay[] = [];
  days.forEach((day, i) => {
    week.push(day);
    if (week.length === 7 || i === days.length - 1) {
      weeks.push(week);
      week = [];
    }
  });
  return weeks;
}

export default function ActivityTile({ activity }: { activity: ActivityDay[] }) {
  const weeks = getWeeks(activity);
  const total = activity.filter((d) => d.count > 0).length;

  return (
    <BentoTile delay={0.2} className="col-span-2 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-syne font-semibold text-sm text-[var(--muted)] uppercase tracking-widest">
          Activity
        </h2>
        <span className="text-xs text-[var(--muted)]">
          <span className="text-[var(--accent)] font-semibold">{total}</span> active days
        </span>
      </div>

      <div className="overflow-x-auto">
        <div className="flex gap-[3px] min-w-max">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day, di) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: wi * 0.005 + di * 0.002 }}
                  title={`${day.date}: ${day.count} sessions`}
                  className={`w-[10px] h-[10px] rounded-[2px] ${INTENSITY[day.count] ?? INTENSITY[0]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-1.5 mt-3 justify-end">
        <span className="text-[10px] text-[var(--muted)]">Less</span>
        {INTENSITY.map((cls, i) => (
          <div key={i} className={`w-2.5 h-2.5 rounded-[2px] ${cls}`} />
        ))}
        <span className="text-[10px] text-[var(--muted)]">More</span>
      </div>
    </BentoTile>
  );
}

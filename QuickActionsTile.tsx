'use client';
import { Play, Plus, Search, Download } from 'lucide-react';
import BentoTile from '@/components/ui/BentoTile';

const actions = [
  { icon: Play, label: 'Resume', desc: 'Continue last session', color: '#4ade80' },
  { icon: Search, label: 'Explore', desc: 'Browse catalog', color: '#818cf8' },
  { icon: Plus, label: 'Enroll', desc: 'New course', color: '#fbbf24' },
  { icon: Download, label: 'Download', desc: 'Offline study', color: '#fb923c' },
];

export default function QuickActionsTile() {
  return (
    <BentoTile delay={0.1} className="p-5">
      <h2 className="font-syne font-semibold text-sm text-[var(--muted)] uppercase tracking-widest mb-4">
        Quick Actions
      </h2>
      <div className="flex flex-col gap-2">
        {actions.map(({ icon: Icon, label, desc, color }) => (
          <button
            key={label}
            className="flex items-center gap-3 p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] hover:border-[rgba(255,255,255,0.12)] transition-all text-left group"
          >
            <div
              className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
              style={{ background: `${color}22` }}
            >
              <Icon size={15} style={{ color }} />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                {label}
              </p>
              <p className="text-[11px] text-[var(--muted)]">{desc}</p>
            </div>
          </button>
        ))}
      </div>
    </BentoTile>
  );
}

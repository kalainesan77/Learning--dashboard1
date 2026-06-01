'use client';
import { LayoutDashboard, BookOpen, BarChart3, Trophy, Settings } from 'lucide-react';
import { clsx } from 'clsx';

const items = [
  { icon: LayoutDashboard, label: 'Home', active: true },
  { icon: BookOpen, label: 'Courses' },
  { icon: BarChart3, label: 'Stats' },
  { icon: Trophy, label: 'Awards' },
  { icon: Settings, label: 'Settings' },
];

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 flex items-center justify-around px-2 py-3 bg-[var(--surface)] border-t border-[var(--border)]">
      {items.map((item) => (
        <button
          key={item.label}
          className={clsx(
            'flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-colors',
            item.active ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
          )}
        >
          <item.icon size={20} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

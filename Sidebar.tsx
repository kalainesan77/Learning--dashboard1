'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, BookOpen, BarChart3, Settings, Trophy, ChevronLeft, Zap } from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard', active: true },
  { icon: BookOpen, label: 'Courses', href: '/courses' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: Trophy, label: 'Achievements', href: '/achievements' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="hidden md:flex flex-col h-screen sticky top-0 bg-[var(--surface)] border-r border-[var(--border)] overflow-hidden shrink-0"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[var(--border)]">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent)] shrink-0">
          <Zap size={16} color="#0a0c10" strokeWidth={2.5} />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="font-syne font-700 text-sm text-[var(--text)] whitespace-nowrap"
            >
              LearnOS
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 flex flex-col gap-1">
        {navItems.map((item) => (
          <motion.a
            key={item.href}
            href={item.href}
            className={clsx(
              'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors duration-150',
              item.active
                ? 'text-[var(--text)] bg-[var(--surface-2)]'
                : 'text-[var(--muted)] hover:text-[var(--text)] hover:bg-[rgba(255,255,255,0.04)]'
            )}
          >
            {item.active && (
              <motion.div
                layoutId="nav-highlight"
                className="absolute inset-0 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]"
                style={{ zIndex: -1 }}
              />
            )}
            <item.icon size={17} strokeWidth={1.8} className="shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="whitespace-nowrap font-dm font-medium"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            {item.active && !collapsed && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            )}
          </motion.a>
        ))}
      </nav>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center p-4 border-t border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)] transition-colors"
      >
        <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronLeft size={16} />
        </motion.div>
      </button>
    </motion.aside>
  );
}

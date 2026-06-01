'use client';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0-100
  color?: string;
  height?: number;
  delay?: number;
}

export default function ProgressBar({ value, color = 'var(--accent)', height = 4, delay = 0 }: ProgressBarProps) {
  return (
    <div
      className="w-full rounded-full overflow-hidden bg-[var(--surface-2)]"
      style={{ height }}
    >
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: '0%' }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, delay, ease: [0.23, 1, 0.32, 1] }}
      />
    </div>
  );
}

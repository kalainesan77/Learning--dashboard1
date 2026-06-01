'use client';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface BentoTileProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  delay?: number;
}

export default function BentoTile({ children, className, glowColor, delay = 0 }: BentoTileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ scale: 1.012, y: -2 }}
      style={glowColor ? ({ '--tile-glow': glowColor } as React.CSSProperties) : undefined}
      className={clsx(
        'relative overflow-hidden rounded-2xl',
        'bg-[var(--surface)] border border-[var(--border)]',
        'transition-all duration-200',
        'hover:border-[rgba(255,255,255,0.12)]',
        glowColor && 'hover:[box-shadow:0_0_24px_var(--tile-glow)]',
        className
      )}
    >
      {children}
    </motion.div>
  );
}

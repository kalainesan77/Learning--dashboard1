'use client';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { Course } from '@/types';
import DynamicIcon from '@/components/ui/DynamicIcon';
import ProgressBar from '@/components/ui/ProgressBar';

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.06, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -3 }}
      className="group relative flex flex-col gap-4 p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[rgba(255,255,255,0.12)] transition-all duration-200 cursor-pointer overflow-hidden"
    >
      {/* Ambient background */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-10 blur-2xl pointer-events-none transition-opacity group-hover:opacity-20"
        style={{ background: course.color }}
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0"
          style={{ background: `${course.color}22` }}
        >
          <DynamicIcon name={course.icon} size={18} color={course.color} />
        </div>
        <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-[var(--muted)] group-hover:text-[var(--text)] transition-colors">
          <ChevronRight size={14} />
        </span>
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="font-syne font-semibold text-[var(--text)] text-sm leading-snug mb-1">
          {course.title}
        </h3>
        <p className="text-[11px] text-[var(--muted)] line-clamp-2 leading-relaxed">
          {course.description}
        </p>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between text-[11px] text-[var(--muted)] mb-2">
          <span>{course.completed_lessons}/{course.total_lessons} lessons</span>
          <span style={{ color: course.color }} className="font-semibold">{course.progress}%</span>
        </div>
        <ProgressBar value={course.progress} color={course.color} delay={0.2 + index * 0.06} />
      </div>
    </motion.div>
  );
}

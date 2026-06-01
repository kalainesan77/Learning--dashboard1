import type { Course } from '@/types';
import CourseCard from './CourseCard';
import BentoTile from '@/components/ui/BentoTile';

export default function CourseGrid({ courses }: { courses: Course[] }) {
  return (
    <BentoTile delay={0.15} className="col-span-2 p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-syne font-semibold text-sm text-[var(--muted)] uppercase tracking-widest">
          My Courses
        </h2>
        <button className="text-xs text-[var(--accent)] hover:text-[var(--text)] transition-colors font-medium">
          View all →
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {courses.map((course, i) => (
          <CourseCard key={course.id} course={course} index={i} />
        ))}
      </div>
    </BentoTile>
  );
}

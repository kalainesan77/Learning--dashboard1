export default function CourseGridSkeleton() {
  return (
    <div className="col-span-2 rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-5">
      <div className="shimmer h-4 w-24 rounded mb-5" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3 p-4 rounded-2xl border border-[var(--border)]">
            <div className="shimmer h-10 w-10 rounded-xl" />
            <div className="shimmer h-3 w-3/4 rounded" />
            <div className="shimmer h-2.5 w-full rounded" />
            <div className="shimmer h-1.5 w-full rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

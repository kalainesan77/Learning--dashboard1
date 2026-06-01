export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-[var(--bg)]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-2 border-[var(--border)] border-t-[var(--accent)] animate-spin" />
        </div>
        <p className="font-syne text-sm text-[var(--muted)] tracking-widest uppercase">Loading</p>
      </div>
    </div>
  );
}

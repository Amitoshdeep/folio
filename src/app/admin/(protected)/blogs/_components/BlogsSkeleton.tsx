export default function BlogsSkeleton() {
  return (
    <div
      className="animate-pulse space-y-4"
      aria-busy="true"
      aria-label="Loading blogs"
    >
      <div className="h-8 border-b border-neutral-200" />

      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-4 border-b border-neutral-200 py-4"
        >
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-neutral-200" />
            <div className="h-3 w-16 rounded bg-neutral-200" />
          </div>

          <div className="h-5 w-16 rounded bg-neutral-200" />
          <div className="h-3 w-20 rounded bg-neutral-200" />
          <div className="h-4 w-8 rounded bg-neutral-200" />
        </div>
      ))}
    </div>
  );
}
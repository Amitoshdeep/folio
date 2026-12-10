export default function GallerySkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading gallery"
      className="space-y-6 animate-pulse"
    >
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-24 rounded-lg bg-neutral-100"
          />
        ))}
      </div>

      <div className="h-9 w-56 rounded-md bg-neutral-100" />

      <div className="grid grid-cols-1 gap-4
        sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-lg
              border border-border"
          >
            <div className="aspect-4/3 bg-neutral-100" />

            <div className="space-y-3 p-4">
              <div className="h-4 w-3/4 rounded bg-neutral-200" />
              <div className="h-3 w-1/2 rounded bg-neutral-100" />
              <div className="h-7 w-24 rounded bg-neutral-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
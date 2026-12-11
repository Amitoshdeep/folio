export default function GalleryCarouselSkeleton() {
  return (
    <section
      role="status"
      aria-label="Loading gallery"
      className="min-w-0 space-y-4
        motion-safe:animate-pulse"
    >
      <div className="flex items-center justify-between">
        <div className="h-5 w-16 rounded bg-neutral-200" />

        <div className="h-3 w-12 rounded bg-neutral-200" />
      </div>

      <div className="flex gap-3 overflow-hidden">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="aspect-square w-37.5
              shrink-0 rounded-lg
              bg-neutral-200 sm:w-42"
          />
        ))}
      </div>
    </section>
  );
}
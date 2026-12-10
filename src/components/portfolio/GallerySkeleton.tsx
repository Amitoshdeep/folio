const heights = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-square",
];

export default function GallerySkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading photographs"
      className="columns-1 gap-4 sm:columns-2
        motion-safe:animate-pulse"
    >
      {heights.map((height, index) => (
        <div
          key={index}
          className="mb-5 break-inside-avoid space-y-2"
        >
          <div
            className={`${height} rounded-lg bg-neutral-200`}
          />

          <div className="flex justify-between">
            <div className="h-3 w-24 rounded bg-neutral-100" />
            <div className="h-3 w-8 rounded bg-neutral-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
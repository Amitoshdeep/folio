import { ArrowUpRight } from "lucide-react";
import { getLatestVideos } from "@/lib/youtube";
import { getFeaturedProjects } from "@/queries/projects";

export default async function LatestVideos() {
  const videos = await getLatestVideos();
  const projects = await getFeaturedProjects();

  if (!videos.length) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-muted/70 font-mono text-lg">
          LATEST VIDEOS
        </h2>

        <a
          href="https://www.youtube.com/@luv2lag"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 font-mono
          text-sm text-muted/70 hover:text-foreground
          transition-colors"
        >
          View all
          <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="divide-y divide-border">
        {videos.map((video) => (
          <a
            key={video.id}
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center
            justify-between gap-4 py-4"
          >
            <div className="flex flex-col gap-1">
              <h3 className="font-medium">
                {video.title}
              </h3>

              <span className="font-mono text-xs text-muted/70">
                {new Date(video.publishedAt).toLocaleDateString(
                  "en-US",
                  {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "UTC",
                  }
                )}
              </span>
            </div>

            <ArrowUpRight
              size={16}
              className="shrink-0 text-muted/70
              transition-transform
              group-hover:translate-x-0.5
              group-hover:-translate-y-0.5"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
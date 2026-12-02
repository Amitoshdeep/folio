import { YoutubeStats } from "@/types/global";

export async function getYoutubeStats(): Promise<YoutubeStats> {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const handle = process.env.YOUTUBE_HANDLE;

    if (!apiKey || !handle) {
      throw new Error("Missing YouTube environment variables");
    }

    const url = new URL(
      "https://www.googleapis.com/youtube/v3/channels"
    );

    url.searchParams.set("part", "statistics");
    url.searchParams.set("forHandle", handle);
    url.searchParams.set("key", apiKey);

    const data = await fetch(url, {
      next: {
        revalidate: 86400
      }
    });

    if (!data.ok) {
      throw new Error("Failed to fetch YouTube statistics");
    }

    const res = await data.json();

    const stats = res.items?.[0]?.statistics;

    return {
      subscribers:
        stats?.subscriberCount != null
          ? Number(stats.subscriberCount)
          : null,

      videos:
        stats?.videoCount != null
          ? Number(stats.videoCount)
          : null
    };

  } catch {
    console.error("Unable to retrieve YouTube statistics");

    return {
      subscribers: null,
      videos: null
    };
  }
}
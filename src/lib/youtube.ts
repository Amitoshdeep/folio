import { YoutubeStats } from "@/types/global";
import type { YoutubeVideo } from "@/types/global";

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

export async function getLatestVideos(): Promise<YoutubeVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const handle = process.env.YOUTUBE_HANDLE!;

  if (!apiKey) return [];

  try {
    const channelUrl = new URL(
      "https://www.googleapis.com/youtube/v3/channels"
    );

    channelUrl.searchParams.set("part", "contentDetails");
    channelUrl.searchParams.set("forHandle", handle);
    channelUrl.searchParams.set("key", apiKey);

    const channelResponse = await fetch(channelUrl, {
      next: { revalidate: 86400 },
    });

    if (!channelResponse.ok) return [];

    const channelData = await channelResponse.json();

    const playlistId =
      channelData.items?.[0]?.contentDetails
        ?.relatedPlaylists?.uploads;

    if (!playlistId) return [];

    const videosUrl = new URL(
      "https://www.googleapis.com/youtube/v3/playlistItems"
    );

    videosUrl.searchParams.set(
      "part", "snippet,contentDetails,status"
    );
    videosUrl.searchParams.set("playlistId", playlistId);
    videosUrl.searchParams.set("maxResults", "10");
    videosUrl.searchParams.set("key", apiKey);

    const videosResponse = await fetch(videosUrl, {
      next: { revalidate: 3600 },
    });

    if (!videosResponse.ok) return [];

    const videosData = await videosResponse.json();

    type PlaylistItem = {
      snippet: { title: string };
      contentDetails: {
        videoId: string;
        videoPublishedAt?: string;
      };
      status: { privacyStatus: string };
    };

    const items: PlaylistItem[] = videosData.items ?? [];

    return items
      .filter(
        (item) =>
          item.status.privacyStatus === "public" &&
          item.contentDetails.videoPublishedAt
      )
      .map((item) => ({
        id: item.contentDetails.videoId,
        title: item.snippet.title,
        publishedAt: item.contentDetails.videoPublishedAt!,
      }))
      .sort(
        (a, b) =>
          Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
      )
      .slice(0, 3);
  } catch {
    console.error("Failed to fetch YouTube videos");
    return [];
  }
}
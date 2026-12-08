export type YoutubeStats = {
  subscribers: number | null;
  videos: number | null;
};

export type YoutubeVideo = {
  id: string;
  title: string;
  publishedAt: string;
};

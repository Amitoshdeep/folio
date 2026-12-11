import { getGithubStats } from "@/lib/github";
import { isGifImage } from "@/lib/image-utils";
import { resolveSocialPlatform, socialIcons } from "@/lib/social-icons";
import { getYoutubeStats } from "@/lib/youtube";
import { getProfile } from "@/queries/profiles";
import Image from "next/image";

async function Introduction() {
  const [githubStats, youtubeStats, profile] = await Promise.all([
    getGithubStats(),
    getYoutubeStats(),
    getProfile()
  ]);

  if (!profile) return null;

  return (
    <section className="flex flex-col gap-7">
      <Image
        src={profile.avatar || "/avatar-v2.webp"}
        unoptimized={isGifImage(profile.avatar)}
        alt="Profile avatar"
        width={256}
        height={256}
        priority
        className="size-32 rounded-full border border-border object-cover"
      />

      <div className="flex flex-col gap-5">
        <h1 className="font-semibold text-2xl sm:text-3xl">
          {profile.name}
        </h1>

        <p className="text-muted text-base sm:text-xl">
          {profile.title}
        </p>

        <p className="text-muted text-base sm:text-xl">
          {profile.bio}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-7.5">
        {profile.socials.map((social) => {
          const platform = resolveSocialPlatform(social.platform);

          if (!platform) return null;

          const Icon = socialIcons[platform];

          return (
            <a
              key={social.platform}
              href={social.url}
              target={platform === "email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.platform}
            >
              <Icon
                size={22}
                className="text-muted cursor-pointer transition-colors duration-300 hover:text-foreground"
              />
            </a>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 font-mono text-sm text-muted/90 sm:text-base">
        <div className="flex items-center gap-2">
          <socialIcons.youtube />
          {youtubeStats.subscribers ?? "-"} subscribers ·{" "}
          {youtubeStats.videos ?? "-"} videos
        </div>

        <div className="flex items-center gap-2">
          <socialIcons.github />
          {githubStats.followers ?? "-"} followers ·{" "}
          {githubStats.repos ?? "-"} repos
        </div>
      </div>
    </section>
  );
}

export default Introduction;

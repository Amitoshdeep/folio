import { getGithubStats } from "@/lib/github";
import { getYoutubeStats } from "@/lib/youtube";
import { getProfile } from "@/queries/profiles";
import Image from "next/image";
import { Mail } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube
} from "react-icons/fa";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  youtube: FaYoutube,
  email: Mail
};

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

      <div className="flex gap-7.5 items-center">
        {profile.socials.map((social) => {
          const Icon =
            socialIcons[social.platform as keyof typeof socialIcons];

          if (!Icon) return null;

          return (
            <a
              key={social.platform}
              href={social.url}
              target={social.platform === "email" ? undefined : "_blank"}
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
          <FaYoutube />
          {youtubeStats.subscribers ?? "-"} subscribers ·{" "}
          {youtubeStats.videos ?? "-"} videos
        </div>

        <div className="flex items-center gap-2">
          <FaGithub />
          {githubStats.followers ?? "-"} followers ·{" "}
          {githubStats.repos ?? "-"} repos
        </div>
      </div>
    </section>
  );
}

export default Introduction;

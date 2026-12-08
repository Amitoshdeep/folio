import { Globe, Mail, Rss } from "lucide-react";
import {
  FaDev,
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaGitlab,
  FaInstagram,
  FaLinkedin,
  FaMedium,
  FaPatreon,
  FaReddit,
  FaSpotify,
  FaStackOverflow,
  FaSteam,
  FaTelegram,
  FaTwitch,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FaBluesky, FaThreads, FaXTwitter } from "react-icons/fa6";
import {
  SiAnilist,
  SiCodeberg,
  SiCodeforces,
  SiHackerrank,
  SiHashnode,
  SiKofi,
  SiLeetcode,
  SiMyanimelist,
} from "react-icons/si";

export const socialIcons = {
  github: FaGithub,
  gitlab: FaGitlab,
  codeberg: SiCodeberg,
  stackoverflow: FaStackOverflow,
  leetcode: SiLeetcode,
  hackerrank: SiHackerrank,
  codeforces: SiCodeforces,
  dev: FaDev,
  hashnode: SiHashnode,
  medium: FaMedium,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  youtube: FaYoutube,
  twitter: FaXTwitter,
  threads: FaThreads,
  bluesky: FaBluesky,
  reddit: FaReddit,
  facebook: FaFacebook,
  discord: FaDiscord,
  telegram: FaTelegram,
  whatsapp: FaWhatsapp,
  email: Mail,
  spotify: FaSpotify,
  steam: FaSteam,
  twitch: FaTwitch,
  anilist: SiAnilist,
  myanimelist: SiMyanimelist,
  patreon: FaPatreon,
  kofi: SiKofi,
  website: Globe,
  rss: Rss,
};

export type SocialPlatform = keyof typeof socialIcons;

function isSocialPlatform(platform: string): platform is SocialPlatform {
  return Object.hasOwn(socialIcons, platform);
}

export function resolveSocialPlatform(value: string): SocialPlatform | undefined {
  const platform = value.trim().toLowerCase();

  if (platform === "mail") return "email";
  if (platform === "x") return "twitter";

  return isSocialPlatform(platform) ? platform : undefined;
}

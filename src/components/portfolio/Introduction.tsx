import { getGithubContributions, getGithubStats } from "@/lib/github";
import { getYoutubeStats } from "@/lib/youtube";
import { socials } from "@/utils/data"
import Image from "next/image";
import { FaGithub, FaYoutube } from "react-icons/fa"

async function Introduction() {
  const [githubStats, youtubeStats] = await Promise.all([
    getGithubStats(),
    getYoutubeStats()
  ]);

  const contributions = await getGithubContributions();

  console.log(contributions);

  return (
    <section
    className="
    flex flex-col gap-7
      ">
        <Image
          src="/avatar-v2.webp"
          alt="Profile avatar"
          width={256}
          height={256}
          priority
          className="size-32 rounded-full border border-border object-cover"
        />

      <div
      className="
      flex flex-col gap-5
      ">
        <h1
        className="
        font-semibold 
        text-3xl
        ">
          Amitoshdeep Singh
        </h1>

        <p
        className="
        text-muted text-xl
        ">
          Infrastructure & Application Developer
        </p>

        <p
        className="
        text-muted text-xl
        ">
          I build developer tools, web applications and explore the infrastructure that powers them.
        </p>
      </div>

    
      <div
      className="
      flex gap-7.5 items-center
      ">
      {
        socials.map( (social) => (
          <a
          key={social.name}
          href={social.href}
          target={social.name === "Mail" ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={social.name}
          >
            <social.icon 
            size={22}
            className="text-muted cursor-pointer duration-300 hover:text-foreground"
            />
          </a>
        ) )
      }
      </div>

      <div
      className="
      flex flex-col gap-3 font-mono text-muted/90
      ">
        <div
        className="flex items-center gap-2">
          <FaYoutube />
          {youtubeStats.subscribers ?? "-"} subscribers ·{" "}
          {youtubeStats.videos ?? "-"} videos
        </div>

        <div
        className="flex items-center gap-2">
          <FaGithub />
          {githubStats.followers ?? "-"} followers ·{" "} 
          {githubStats.repos ?? "-"} repos
        </div>
      </div>
    </section>
  )
}

export default Introduction
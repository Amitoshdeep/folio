import { getProfile } from "@/queries/profiles";
import { FaGithub } from "react-icons/fa";
import { Mail } from "lucide-react";

const footerIcons = {
  github: FaGithub,
  email: Mail,
};

export default async function Footer() {
  const profile = await getProfile();

  const socials = profile?.socials.filter(
    (social) =>
      social.platform === "github" ||
      social.platform === "email"
  ) ?? [];

  return (
    <footer className="flex flex-col gap-8 border-t border-border pt-6">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted">
          © 2026 {profile?.name ?? "Amitoshdeep Singh"}
        </span>

        <div className="flex items-center gap-5">
          {socials.map((social) => {
            const Icon =
              footerIcons[
                social.platform as keyof typeof footerIcons
              ];

            return (
              <a
                key={social.platform}
                href={social.url}
                target={
                  social.platform === "email"
                    ? undefined
                    : "_blank"
                }
                rel="noopener noreferrer"
                aria-label={social.platform}
                className="text-muted hover:text-foreground transition-colors"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <p className="text-sm text-muted">
          日々、少しずつ。
        </p>

        <p className="font-mono text-xs text-muted/70">
          A little better, every day.
        </p>
      </div>
    </footer>
  );
}
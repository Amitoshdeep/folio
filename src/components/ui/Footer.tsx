import { socials } from "@/utils/data";

export default function Footer() {
  return (
    <footer className="border-t border-border pt-6 flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted/70">
          © 2026 Amitoshdeep Singh
        </p>

        <div className="flex items-center gap-4">
          {socials
            .filter((social) =>
              ["GitHub", "Mail"].includes(social.name)
            )
            .map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.name === "Mail" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <social.icon
                  size={18}
                  className="text-muted/70 hover:text-foreground transition-colors"
                />
              </a>
            ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-1">
        <p lang="ja" className="text-sm text-muted">
          日々、少しずつ。
        </p>

        <p className="font-mono text-xs text-muted/70">
          A little better, every day.
        </p>
      </div>
    </footer>
  );
}
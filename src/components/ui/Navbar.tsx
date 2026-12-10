import Link from "next/link";
import { getProfile } from "@/queries/profiles";

export default async function Navbar() {
  const profile = await getProfile();

  const linkClass =
    "whitespace-nowrap transition-colors hover:text-foreground";

  return (
    <header className="sticky top-0 z-50 bg-background">
      <nav className="flex items-center justify-between gap-2 py-3 font-mono sm:gap-4">
        <Link
          href="/"
          aria-label="Amitoshdeep Singh — Home"
          className="shrink-0 font-medium transition-colors hover:text-muted"
        >
          <span className="hidden sm:inline">amitoshdeep</span>
          <span className="sm:hidden">AS.</span>
        </Link>

        <div className="flex items-center gap-3 text-xs text-muted sm:gap-5 sm:text-sm">
          <Link href="/projects" className={linkClass}>
            projects
          </Link>

          <Link href="/blogs" className={linkClass}>
            blogs
          </Link>

          {profile?.resume && (
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              resume
            </a>
          )}

          <Link href="/gallery" className={linkClass}>
            gallery
          </Link>
        </div>
      </nav>
    </header>
  );
}
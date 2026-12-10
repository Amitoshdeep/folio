import Link from "next/link";
import { getProfile } from "@/queries/profiles";

export default async function Navbar() {
  const profile = await getProfile();

  return (
    <header className="sticky top-0 z-50 bg-background">
      <nav className="flex items-center justify-between gap-4 py-3 font-mono">
        <Link
          href="/"
          className="font-medium hover:text-muted transition-colors"
        >
          amitoshdeep
        </Link>

        <div className="flex items-center gap-5 text-sm text-muted">
          <Link
            href="/projects"
            className="hover:text-foreground transition-colors"
          >
            projects
          </Link>

          <Link
            href="/blogs"
            className="hover:text-foreground transition-colors"
          >
            blogs
          </Link>

          {profile?.resume && (
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              resume
            </a>
          )}

          <Link href="/gallery">
            Gallery
          </Link>
        </div>
      </nav>
    </header>
  );
}
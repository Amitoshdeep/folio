import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between gap-4 font-mono">
      <Link
        href="/"
        className="text-foreground"
      >
        amitoshdeep
      </Link>

      <div className="flex items-center gap-4 text-sm text-muted">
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

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          resume
        </a>
      </div>
    </nav>
  );
}
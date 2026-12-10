"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


const links = [
  { label: "Overview", href: "/admin" },
  { label: "Profile", href: "/admin/profile" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Blogs", href: "/admin/blogs" },
  { label: "Gallery", href: "/admin/gallery"},
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-6 border-b border-border font-mono text-sm">
      {links.map(({ label, href }) => {
        const isActive =
          href === "/admin"
            ? pathname === href
            : pathname === href ||
              pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`pb-3 border-b-2 transition-colors ${
              isActive
                ? "border-foreground text-foreground"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
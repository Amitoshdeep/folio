import Link from "next/link";
import { Search } from "lucide-react";

import type {
  ProjectStatus,
} from "@/types/project";

type ProjectFiltersProps = {
  search: string;
  status: ProjectStatus;
};

export default function ProjectFilters({
  search,
  status,
}: ProjectFiltersProps) {
  return (
    <form
      action="/admin/projects"
      method="GET"
      className="flex flex-wrap items-center gap-2"
    >
      <div className="relative min-w-40 flex-1">
        <Search
          size={15}
          className="absolute left-3 top-1/2
            -translate-y-1/2 text-muted"
        />

        <input
          name="search"
          aria-label="Search projects"
          defaultValue={search}
          placeholder="Search projects..."
          maxLength={100}
          className="w-full rounded-md border
            border-border bg-transparent py-2
            pl-9 pr-3 text-sm outline-none
            focus:border-neutral-500"
        />
      </div>

      <select
        name="status"
        aria-label="Featured status"
        defaultValue={status}
        className="rounded-md border border-border
          bg-background px-3 py-2 text-sm outline-none"
      >
        <option value="all">All projects</option>
        <option value="featured">Featured</option>
        <option value="regular">Not featured</option>
      </select>

      <button
        type="submit"
        className="rounded-md bg-foreground px-4
          py-2 text-sm text-background hover:opacity-90"
      >
        Filter
      </button>

      {(search || status !== "all") && (
        <Link
          href="/admin/projects"
          className="px-2 text-xs text-muted
            hover:text-foreground"
        >
          Reset
        </Link>
      )}
    </form>
  );
}
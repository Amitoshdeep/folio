import { Search } from "lucide-react";
import Link from "next/link";

export default function BlogFilters({
  search,
  status,
}: {
  search: string;
  status: string;
}) {
  return (
    <form
      action="/admin/blogs"
      method="GET"
      className="flex flex-wrap items-center gap-3"
    >
      <div className="relative min-w-40 flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          name="search"
          defaultValue={search}
          placeholder="Search blogs..."
          aria-label="Search blogs"
          maxLength={100}
          className="w-full rounded-md border border-neutral-200 bg-transparent py-2 pl-9 pr-3 text-sm outline-none focus:border-neutral-400"
        />
      </div>

      <select
        name="status"
        defaultValue={status}
        aria-label="Publication status"
        className="rounded-md border border-neutral-200 bg-transparent px-3 py-2 text-sm outline-none"
      >
        <option value="all">All statuses</option>
        <option value="published">Published</option>
        <option value="draft">Drafts</option>
      </select>

      <button
        type="submit"
        className="cursor-pointer rounded-md bg-foreground px-4 py-2 text-sm text-background transition-opacity hover:opacity-80"
      >
        Filter
      </button>

      {(search || status !== "all") && (
        <Link
          href="/admin/blogs"
          className="text-xs text-muted hover:text-foreground"
        >
          Reset
        </Link>
      )}
    </form>
  );
}

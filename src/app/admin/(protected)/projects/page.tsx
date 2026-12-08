import Link from "next/link";
import { Suspense } from "react";
import { Plus } from "lucide-react";

import type { Metadata } from "next";
import type { ProjectPageProps } from "@/types/project";

import ProjectList from "./_components/ProjectList";

export const metadata: Metadata = {
  title: "Manage Projects",
};

function ProjectsSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-10 rounded-md bg-neutral-200" />

      <div className="divide-y divide-border
        rounded-lg border border-border"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 p-4"
          >
            <div className="h-4 w-36 rounded bg-neutral-200" />

            <div className="h-3 w-3/4 rounded bg-neutral-100" />

            <div className="flex gap-2">
              <div className="h-5 w-14 rounded bg-neutral-100" />
              <div className="h-5 w-16 rounded bg-neutral-100" />
              <div className="h-5 w-12 rounded bg-neutral-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminProjectsPage({
  searchParams,
}: ProjectPageProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap
        items-start justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-semibold
            tracking-tight"
          >
            Projects.
          </h1>

          <p className="mt-1 text-sm text-muted">
            Manage the projects displayed on your portfolio.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2
            rounded-md bg-foreground px-4 py-2
            text-sm text-background hover:opacity-90"
        >
          <Plus size={15} />
          New project
        </Link>
      </div>

      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectList searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
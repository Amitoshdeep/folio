import Link from "next/link";
import { redirect } from "next/navigation";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
} from "lucide-react";

import { getAdminProjects } from "@/queries/admin-projects";

import type {
  ProjectPageProps,
  ProjectStatus,
} from "@/types/project";

import ProjectFilters from "./ProjectFilters";
import ProjectRowActions from "./ProjectRowActions";

function buildPageUrl(
  page: number,
  search: string,
  status: ProjectStatus
) {
  const params = new URLSearchParams();

  if (search) params.set("search", search);

  if (status !== "all") {
    params.set("status", status);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();

  return query
    ? `/admin/projects?${query}`
    : "/admin/projects";
}

export default async function ProjectList({
  searchParams,
}: ProjectPageProps) {
  const params = await searchParams;

  const search =
    typeof params.search === "string"
      ? params.search.trim().slice(0, 100)
      : "";

  const status: ProjectStatus =
    params.status === "featured" ||
    params.status === "regular"
      ? params.status
      : "all";

  const parsedPage =
    typeof params.page === "string"
      ? Number(params.page)
      : 1;

  const page =
    Number.isSafeInteger(parsedPage) && parsedPage > 0
      ? parsedPage
      : 1;

  const { projects, pagination } =
    await getAdminProjects({
      search,
      status,
      page,
    });

  if (page !== pagination.currentPage) {
    redirect(
      buildPageUrl(
        pagination.currentPage,
        search,
        status
      )
    );
  }

  const hasFilters =
    Boolean(search) || status !== "all";

  const firstItem = pagination.totalProjects
    ? (pagination.currentPage - 1) *
        pagination.limit + 1
    : 0;

  const lastItem = Math.min(
    pagination.currentPage * pagination.limit,
    pagination.totalProjects
  );

  return (
    <div className="space-y-5">
      <ProjectFilters
        key={`${search}:${status}`}
        search={search}
        status={status}
      />

      {!projects.length ? (
        <div className="flex flex-col items-center
          rounded-lg border border-dashed
          border-border px-6 py-14 text-center"
        >
          <FolderOpen
            size={28}
            className="mb-3 text-muted"
          />

          <h2 className="text-sm font-medium">
            {hasFilters
              ? "No matching projects."
              : "No projects yet."}
          </h2>

          <p className="mt-1 text-sm text-muted">
            {hasFilters
              ? "Try changing your search or filters."
              : "Add your first project to your portfolio."}
          </p>

          <Link
            href={
              hasFilters
                ? "/admin/projects"
                : "/admin/projects/new"
            }
            className="mt-4 text-sm underline
              underline-offset-4"
          >
            {hasFilters
              ? "Clear filters"
              : "Create project"}
          </Link>
        </div>
      ) : (
        <>
          <div className="divide-y divide-border
            overflow-hidden rounded-lg border border-border"
          >
            {projects.map((project) => (
              <div
                key={project._id}
                className="flex items-start
                  justify-between gap-3 p-4"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap
                    items-center gap-2"
                  >
                    <Link
                      href={`/admin/projects/${project._id}/edit`}
                      className="wrap-break-word text-sm
                        font-medium hover:underline
                        underline-offset-4"
                    >
                      {project.name}
                    </Link>

                    {project.featured && (
                      <span className="rounded-full
                        bg-amber-50 px-2 py-0.5
                        font-mono text-[10px]
                        text-amber-700"
                      >
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="line-clamp-2
                    text-xs leading-relaxed text-muted"
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies
                      ?.slice(0, 6)
                      .map((technology, index) => (
                        <span
                          key={`${technology}-${index}`}
                          className="rounded border
                            border-border px-2 py-0.5
                            font-mono text-[10px]
                            text-muted"
                        >
                          {technology}
                        </span>
                      ))}

                    {project.technologies?.length > 6 && (
                      <span className="font-mono
                        text-[10px] text-muted"
                      >
                        +{project.technologies.length - 6}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap
                    items-center gap-3 text-xs text-muted"
                  >
                    {project.github &&
                      /^https?:\/\//i.test(project.github) && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center
                          gap-1 hover:text-foreground"
                      >
                        GitHub
                        <ArrowUpRight size={12} />
                      </a>
                    )}

                    {project.website &&
                      /^https?:\/\//i.test(project.website) && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center
                          gap-1 hover:text-foreground"
                      >
                        Website
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>

                <ProjectRowActions
                  id={project._id}
                  name={project.name}
                  featured={project.featured ?? false}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center
            justify-between gap-3 font-mono
            text-xs text-muted"
          >
            <span>
              Showing {firstItem}–{lastItem} of{" "}
              {pagination.totalProjects} projects
            </span>

            {pagination.totalPages > 1 && (
              <div className="flex items-center gap-3">
                {pagination.hasPreviousPage ? (
                  <Link
                    href={buildPageUrl(
                      pagination.currentPage - 1,
                      search,
                      status
                    )}
                    aria-label="Previous page"
                    className="rounded border
                      border-border p-1.5
                      hover:bg-neutral-100"
                  >
                    <ChevronLeft size={15} />
                  </Link>
                ) : (
                  <span className="rounded border
                    border-border p-1.5 opacity-30"
                  >
                    <ChevronLeft size={15} />
                  </span>
                )}

                <span>
                  {pagination.currentPage} /{" "}
                  {pagination.totalPages}
                </span>

                {pagination.hasNextPage ? (
                  <Link
                    href={buildPageUrl(
                      pagination.currentPage + 1,
                      search,
                      status
                    )}
                    aria-label="Next page"
                    className="rounded border
                      border-border p-1.5
                      hover:bg-neutral-100"
                  >
                    <ChevronRight size={15} />
                  </Link>
                ) : (
                  <span className="rounded border
                    border-border p-1.5 opacity-30"
                  >
                    <ChevronRight size={15} />
                  </span>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
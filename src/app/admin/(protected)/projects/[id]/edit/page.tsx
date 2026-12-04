import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import type { Metadata } from "next";

import { getAdminProjectById } from "@/queries/admin-projects";
import { updateProject } from "@/actions/projects";

import ProjectForm from "../../_components/ProjectForm";

export const metadata: Metadata = {
  title: "Edit Project",
};

type EditProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function EditProjectContent({
  params,
}: EditProjectPageProps) {
  const { id } = await params;

  const project = await getAdminProjectById(id);

  if (!project) {
    notFound();
  }

  const updateProjectWithId =
    updateProject.bind(null, id);

  return (
    <ProjectForm
      key={id}
      action={updateProjectWithId}
      initialValues={project}
    />
  );
}

function EditProjectSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="space-y-2">
        <div className="h-4 w-24 rounded bg-neutral-200" />
        <div className="h-10 rounded bg-neutral-100" />
      </div>

      <div className="space-y-2">
        <div className="h-4 w-28 rounded bg-neutral-200" />
        <div className="h-28 rounded bg-neutral-100" />
      </div>

      <div className="space-y-2">
        <div className="h-4 w-24 rounded bg-neutral-200" />
        <div className="h-10 rounded bg-neutral-100" />
      </div>

      <div className="h-20 rounded bg-neutral-100" />
    </div>
  );
}

export default function EditProjectPage({
  params,
}: EditProjectPageProps) {
  return (
    <section className="space-y-6">
      <Link
        href="/admin/projects"
        className="inline-flex items-center gap-2
          text-xs text-muted hover:text-foreground"
      >
        <ArrowLeft size={14} />
        Back to projects
      </Link>

      <div>
        <h1 className="text-2xl font-semibold
          tracking-tight"
        >
          Edit project.
        </h1>

        <p className="mt-1 text-sm text-muted">
          Update your project details.
        </p>
      </div>

      <Suspense fallback={<EditProjectSkeleton />}>
        <EditProjectContent params={params} />
      </Suspense>
    </section>
  );
}
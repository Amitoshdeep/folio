import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import type { Metadata } from "next";

import ProjectForm from "../_components/ProjectForm";

export const metadata: Metadata = {
  title: "New Project",
};

export default function NewProjectPage() {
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
          New project.
        </h1>

        <p className="mt-1 text-sm text-muted">
          Add a project to your personal portfolio.
        </p>
      </div>

      <ProjectForm />
    </section>
  );
}
"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { LoaderCircle, Star } from "lucide-react";

import { createProject } from "@/actions/projects";

import type {
  ProjectActionState,
  ProjectFields,
} from "@/types/project";

type ProjectFormProps = {
  action?: (
    state: ProjectActionState,
    formData: FormData
  ) => Promise<ProjectActionState>;

  initialValues?: ProjectFields;
};

const initialState: ProjectActionState = {};

const inputClass =
  "w-full rounded-md border border-border " +
  "bg-transparent px-3 py-2.5 text-sm " +
  "outline-none focus:border-neutral-500";

function FieldError({
  error,
}: {
  error?: string;
}) {
  if (!error) return null;

  return (
    <p className="text-xs text-red-600">
      {error}
    </p>
  );
}

export default function ProjectForm({
  action = createProject,
  initialValues,
}: ProjectFormProps) {
  const [state, formAction, isPending] =
    useActionState(action, initialState);

  const [name, setName] = useState(
    initialValues?.name ?? ""
  );

  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );

  const [technologies, setTechnologies] = useState(
    initialValues?.technologies.join(", ") ?? ""
  );

  const [github, setGithub] = useState(
    initialValues?.github ?? ""
  );

  const [website, setWebsite] = useState(
    initialValues?.website ?? ""
  );

  const [featured, setFeatured] = useState(
    initialValues?.featured ?? false
  );

  const isEditing = Boolean(initialValues);

  const technologyTags = Array.from(
    new Set(
      technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    )
  );

  return (
    <form action={formAction} className="space-y-6">
      {state.message && (
        <div
          role="alert"
          className="rounded-md border border-red-200
            bg-red-50 p-3 text-sm text-red-700"
        >
          {state.message}
        </div>
      )}

      <fieldset
        disabled={isPending}
        className="min-w-0 space-y-6
          disabled:opacity-70"
      >
        {/* Project name */}
        <div className="space-y-2">
          <label
            htmlFor="project-name"
            className="text-sm font-medium"
          >
            Project name
          </label>

          <input
            id="project-name"
            name="name"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            required
            maxLength={100}
            placeholder="Folio"
            aria-invalid={Boolean(state.errors?.name)}
            className={inputClass}
          />

          <FieldError error={state.errors?.name?.[0]} />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="flex items-center
            justify-between gap-2"
          >
            <label
              htmlFor="project-description"
              className="text-sm font-medium"
            >
              Description
            </label>

            <span className="font-mono
              text-xs text-muted"
            >
              {description.length}/1000
            </span>
          </div>

          <textarea
            id="project-description"
            name="description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            required
            maxLength={1000}
            rows={4}
            placeholder="A brief description of the project..."
            aria-invalid={Boolean(
              state.errors?.description
            )}
            className={`${inputClass} resize-y`}
          />

          <FieldError
            error={state.errors?.description?.[0]}
          />
        </div>

        {/* Technologies */}
        <div className="space-y-2">
          <label
            htmlFor="project-technologies"
            className="text-sm font-medium"
          >
            Technologies
          </label>

          <input
            id="project-technologies"
            name="technologies"
            value={technologies}
            onChange={(event) =>
              setTechnologies(event.target.value)
            }
            maxLength={1000}
            placeholder="Next.js, TypeScript, MongoDB"
            aria-invalid={Boolean(
              state.errors?.technologies
            )}
            className={inputClass}
          />

          <p className="text-xs text-muted">
            Separate technologies using commas.
          </p>

          {technologyTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {technologyTags.map((technology) => (
                <span
                  key={technology}
                  className="max-w-full break-all
                    rounded-md border border-border
                    px-2.5 py-1 font-mono
                    text-xs text-muted"
                >
                  {technology}
                </span>
              ))}
            </div>
          )}

          <FieldError
            error={state.errors?.technologies?.[0]}
          />
        </div>

        {/* External links */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <label
              htmlFor="project-github"
              className="text-sm font-medium"
            >
              GitHub URL
            </label>

            <input
              id="project-github"
              name="github"
              type="url"
              value={github}
              onChange={(event) =>
                setGithub(event.target.value)
              }
              maxLength={2048}
              placeholder="https://github.com/..."
              aria-invalid={Boolean(
                state.errors?.github
              )}
              className={inputClass}
            />

            <FieldError
              error={state.errors?.github?.[0]}
            />
          </div>

          <div className="min-w-0 space-y-2">
            <label
              htmlFor="project-website"
              className="text-sm font-medium"
            >
              Website URL
            </label>

            <input
              id="project-website"
              name="website"
              type="url"
              value={website}
              onChange={(event) =>
                setWebsite(event.target.value)
              }
              maxLength={2048}
              placeholder="https://example.com"
              aria-invalid={Boolean(
                state.errors?.website
              )}
              className={inputClass}
            />

            <FieldError
              error={state.errors?.website?.[0]}
            />
          </div>
        </div>

        {/* Featured project */}
        <label className="flex cursor-pointer
          items-center justify-between gap-4
          rounded-lg border border-border p-4"
        >
          <div className="flex items-start gap-3">
            <Star
              size={18}
              className={
                featured
                  ? "mt-0.5 text-amber-500"
                  : "mt-0.5 text-muted"
              }
              fill={featured ? "currentColor" : "none"}
            />

            <div>
              <span className="block text-sm font-medium">
                Featured project
              </span>

              <span className="mt-1 block
                text-xs leading-relaxed text-muted"
              >
                Include this project in the featured
                section of your homepage.
              </span>
            </div>
          </div>

          <input
            type="checkbox"
            name="featured"
            checked={featured}
            onChange={(event) =>
              setFeatured(event.target.checked)
            }
            className="size-4 shrink-0
              accent-neutral-900"
          />
        </label>

        <FieldError
          error={state.errors?.featured?.[0]}
        />
      </fieldset>

      {/* Form actions */}
      <div className="flex items-center
        justify-end gap-3 border-t
        border-border pt-5"
      >
        <Link
          href="/admin/projects"
          className="rounded-md border border-border
            px-4 py-2 text-sm hover:bg-neutral-100"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2
            rounded-md bg-foreground px-4 py-2
            text-sm text-background hover:opacity-90
            disabled:cursor-not-allowed
            disabled:opacity-50"
        >
          {isPending && (
            <LoaderCircle
              size={15}
              className="animate-spin"
            />
          )}

          {isPending
            ? "Saving..."
            : isEditing
              ? "Save changes"
              : "Create project"}
        </button>
      </div>
    </form>
  );
}
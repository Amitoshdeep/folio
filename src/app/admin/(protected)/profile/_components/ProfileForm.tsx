"use client";

import { useActionState, useState } from "react";

import {
  Plus,
  Trash2,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

import { updateProfile } from "@/actions/profile";

import type {
  ProfileFields,
  ProfileActionState,
} from "@/types/global";

type ProfileFormProps = {
  initialValues: ProfileFields;
};

const initialState: ProfileActionState = {};

const inputClass =
  "w-full rounded-md border border-border " +
  "bg-transparent px-3 py-2.5 text-sm " +
  "outline-none focus:border-neutral-500";

const socialPlatforms = [
  "GitHub",
  "LinkedIn",
  "Instagram",
  "Mail",
  "YouTube",
  "Twitter",
  "Discord",
  "Website",
];

function FieldError({ error }: { error?: string }) {
  if (!error) return null;

  return (
    <p className="text-xs text-red-600">
      {error}
    </p>
  );
}

export default function ProfileForm({
  initialValues,
}: ProfileFormProps) {
  const [state, formAction, isPending] =
    useActionState(updateProfile, initialState);

  const [name, setName] = useState(initialValues.name);
  const [title, setTitle] = useState(initialValues.title);
  const [bio, setBio] = useState(initialValues.bio);
  const [avatar, setAvatar] = useState(initialValues.avatar);
  const [resume, setResume] = useState(initialValues.resume);

  const [socials, setSocials] = useState(() =>
    initialValues.socials.map((social, index) => ({
      ...social,
      id: `social-${index}`,
    }))
  );

  function addSocial() {
    if (socials.length >= 10) return;

    setSocials((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        platform: "",
        url: "",
      },
    ]);
  }

  function removeSocial(id: string) {
    setSocials((previous) =>
      previous.filter((social) => social.id !== id)
    );
  }

  function updateSocial(
    id: string,
    field: "platform" | "url",
    value: string
  ) {
    setSocials((previous) =>
      previous.map((social) =>
        social.id === id
          ? { ...social, [field]: value }
          : social
      )
    );
  }

  const serializedSocials = JSON.stringify(
    socials.map(({ platform, url }) => ({
      platform,
      url,
    }))
  );

  return (
    <form action={formAction} className="space-y-8">
      {/* Feedback */}
      {state.message && (
        <div
          role={state.success ? "status" : "alert"}
          className={`flex items-center gap-2
            rounded-md border p-3 text-sm ${
              state.success
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
        >
          {state.success ? (
            <CheckCircle2 size={16} className="shrink-0" />
          ) : (
            <AlertCircle size={16} className="shrink-0" />
          )}

          {state.message}
        </div>
      )}

      <fieldset
        disabled={isPending}
        className="min-w-0 space-y-8 disabled:opacity-70"
      >
        {/* Personal information */}
        <section className="space-y-5">
          <div>
            <h2 className="text-base font-semibold">
              Personal information
            </h2>

            <p className="mt-1 text-xs text-muted">
              Information displayed on your portfolio homepage.
            </p>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <label
              htmlFor="profile-name"
              className="text-sm font-medium"
            >
              Full name
            </label>

            <input
              id="profile-name"
              name="name"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              required
              maxLength={100}
              aria-invalid={Boolean(state.errors?.name)}
              className={inputClass}
            />

            <FieldError error={state.errors?.name?.[0]} />
          </div>

          {/* Professional title */}
          <div className="space-y-2">
            <label
              htmlFor="profile-title"
              className="text-sm font-medium"
            >
              Professional title
            </label>

            <input
              id="profile-title"
              name="title"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              required
              maxLength={150}
              aria-invalid={Boolean(state.errors?.title)}
              className={inputClass}
            />

            <FieldError error={state.errors?.title?.[0]} />
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="profile-bio"
                className="text-sm font-medium"
              >
                Bio
              </label>

              <span className="font-mono text-xs text-muted">
                {bio.length}/2000
              </span>
            </div>

            <textarea
              id="profile-bio"
              name="bio"
              value={bio}
              onChange={(event) =>
                setBio(event.target.value)
              }
              required
              maxLength={2000}
              rows={5}
              aria-invalid={Boolean(state.errors?.bio)}
              className={`${inputClass} resize-y`}
            />

            <FieldError error={state.errors?.bio?.[0]} />
          </div>
        </section>

        {/* Assets */}
        <section className="space-y-5 border-t border-border pt-6">
          <div>
            <h2 className="text-base font-semibold">
              Profile assets
            </h2>

            <p className="mt-1 text-xs text-muted">
              Manage your profile picture and resume.
            </p>
          </div>

          {/* Avatar */}
          <div className="space-y-2">
            <label
              htmlFor="profile-avatar"
              className="text-sm font-medium"
            >
              Avatar path
            </label>

            <input
              id="profile-avatar"
              name="avatar"
              value={avatar}
              onChange={(event) =>
                setAvatar(event.target.value)
              }
              placeholder="/avatar-v2.webp"
              maxLength={2048}
              aria-invalid={Boolean(state.errors?.avatar)}
              className={inputClass}
            />

            <p className="text-xs text-muted">
              Use an image from the public directory.
              Leave empty to use the default avatar.
            </p>

            <FieldError error={state.errors?.avatar?.[0]} />
          </div>

          {/* Resume */}
          <div className="space-y-2">
            <label
              htmlFor="profile-resume"
              className="text-sm font-medium"
            >
              Resume URL
            </label>

            <input
              id="profile-resume"
              name="resume"
              value={resume}
              onChange={(event) =>
                setResume(event.target.value)
              }
              placeholder="/resume.pdf"
              maxLength={2048}
              aria-invalid={Boolean(state.errors?.resume)}
              className={inputClass}
            />

            <p className="text-xs text-muted">
              A local PDF path or an external URL.
            </p>

            <FieldError error={state.errors?.resume?.[0]} />
          </div>
        </section>

        {/* Social links */}
        <section className="space-y-4 border-t border-border pt-6">
          <div className="flex flex-wrap items-start
            justify-between gap-3"
          >
            <div>
              <h2 className="text-base font-semibold">
                Social links
              </h2>

              <p className="mt-1 text-xs text-muted">
                Manage your online presence.
              </p>
            </div>

            <button
              type="button"
              onClick={addSocial}
              disabled={socials.length >= 10}
              className="inline-flex items-center gap-2
                rounded-md border border-border
                px-3 py-2 text-xs hover:bg-neutral-100
                disabled:opacity-50"
            >
              <Plus size={14} />
              Add link
            </button>
          </div>

          <datalist id="social-platforms">
            {socialPlatforms.map((platform) => (
              <option key={platform} value={platform} />
            ))}
          </datalist>

          <input
            type="hidden"
            name="socials"
            value={serializedSocials}
          />

          {socials.length === 0 && (
            <div className="rounded-md border
              border-dashed border-border
              p-6 text-center text-sm text-muted"
            >
              No social links added.
            </div>
          )}

          {socials.map((social, index) => (
            <div
              key={social.id}
              className="space-y-3 rounded-lg
                border border-border p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted">
                  Link {index + 1}
                </span>

                <button
                  type="button"
                  onClick={() => removeSocial(social.id)}
                  title="Remove social link"
                  aria-label={`Remove social link ${index + 1}`}
                  className="rounded p-1.5 text-muted
                    hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>

              <div className="grid gap-3
                sm:grid-cols-[140px_minmax(0,1fr)]"
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor={`${social.id}-platform`}
                    className="text-xs text-muted"
                  >
                    Platform
                  </label>

                  <input
                    id={`${social.id}-platform`}
                    list="social-platforms"
                    value={social.platform}
                    onChange={(event) =>
                      updateSocial(
                        social.id,
                        "platform",
                        event.target.value
                      )
                    }
                    placeholder="GitHub"
                    required
                    maxLength={30}
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0 space-y-1.5">
                  <label
                    htmlFor={`${social.id}-url`}
                    className="text-xs text-muted"
                  >
                    URL
                  </label>

                  <input
                    id={`${social.id}-url`}
                    value={social.url}
                    onChange={(event) =>
                      updateSocial(
                        social.id,
                        "url",
                        event.target.value
                      )
                    }
                    placeholder="https://..."
                    required
                    maxLength={2048}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ))}

          <FieldError error={state.errors?.socials?.[0]} />

          <p className="font-mono text-xs text-muted">
            {socials.length}/10 social links
          </p>
        </section>
      </fieldset>

      {/* Actions */}
      <div className="flex flex-wrap items-center
        justify-between gap-3 border-t border-border pt-5"
      >
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1
            text-xs text-muted hover:text-foreground"
        >
          View public profile
          <ArrowUpRight size={13} />
        </a>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2
            rounded-md bg-foreground px-4 py-2.5
            text-sm text-background hover:opacity-90
            disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending && (
            <LoaderCircle size={15} className="animate-spin" />
          )}

          {isPending ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
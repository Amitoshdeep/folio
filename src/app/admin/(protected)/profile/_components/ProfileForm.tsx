"use client";

import { useActionState, useState, type ReactNode } from "react";
import Image from "next/image";
import MediaUpload from "@/components/ui/MediaUpload";
import {
  Plus,
  Trash2,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  FileText,
} from "lucide-react";

import { updateProfile } from "@/actions/profile";
import { isGifImage } from "@/lib/image-utils";

import type {
  ProfileFields,
  ProfileActionState,
} from "@/types/profile";

type ProfileFormProps = {
  initialValues: ProfileFields;
  socialPlatforms: string[];
  children: ReactNode;
};

const initialState: ProfileActionState = {};

const inputClass =
  "w-full rounded-md border border-border " +
  "bg-transparent px-3 py-2.5 text-sm " +
  "outline-none focus:border-neutral-500";

const moveButtonClass =
  "rounded p-2 text-muted hover:bg-neutral-100 hover:text-foreground disabled:pointer-events-none disabled:opacity-40";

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
  socialPlatforms,
  children,
}: ProfileFormProps) {
  const [state, formAction, isPending] =
    useActionState(updateProfile, initialState);

  const [name, setName] = useState(initialValues.name);
  const [title, setTitle] = useState(initialValues.title);
  const [bio, setBio] = useState(initialValues.bio);
  const [avatar, setAvatar] = useState(initialValues.avatar);
  const [resume, setResume] = useState(initialValues.resume);
  const [avatarUploading, setAvatarUploading] =
    useState(false);

  const [resumeUploading, setResumeUploading] =
    useState(false);

  const isUploading =
    avatarUploading || resumeUploading;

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

  function moveSocial(id: string, direction: -1 | 1) {
    setSocials((previous) => {
      const index = previous.findIndex((social) => social.id === id);
      const destination = index + direction;

      if (index < 0 || destination < 0 || destination >= previous.length) {
        return previous;
      }

      const reordered = [...previous];
      [reordered[index], reordered[destination]] = [
        reordered[destination],
        reordered[index],
      ];

      return reordered;
    });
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
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        {children}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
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
            disabled={isPending || isUploading}
            className="inline-flex items-center gap-2
              rounded-md bg-foreground px-4 py-2.5
              text-sm text-background hover:opacity-90
              disabled:cursor-not-allowed disabled:opacity-50"
          >
            {(isPending || isUploading) && (
              <LoaderCircle
                size={15}
                className="animate-spin"
              />
            )}

            {isUploading
            ? "Uploading..."
            : isPending
              ? "Saving..."
              : "Save changes"}
          </button>
        </div>
      </header>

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
        <section className="space-y-6 border-t border-border pt-6">
          <div>
            <h2 className="text-base font-semibold">
              Profile assets
            </h2>

            <p className="mt-1 text-xs text-muted">
              Manage your profile picture and resume.
            </p>
          </div>

          {/* Avatar */}
          <div className="space-y-3">
            <label className="text-sm font-medium">
              Profile picture
            </label>

            <div className="flex flex-wrap items-center gap-5
              rounded-lg border border-border p-4"
            >
              <Image
                src={avatar || "/avatar-v2.webp"}
                unoptimized={isGifImage(avatar)}
                alt="Profile picture"
                width={88}
                height={88}
                className="size-22 rounded-full
                  border border-border object-cover"
              />

              <div className="min-w-0 flex-1 space-y-3">
                <MediaUpload
                  kind="avatar"
                  label="Change avatar"
                  onUpload={setAvatar}
                  onUploadingChange={setAvatarUploading}
                  disabled={isPending || resumeUploading}
                />

                {avatar && (
                  <button
                    type="button"
                    disabled={isUploading || isPending}
                    onClick={() => setAvatar("")}
                    className="text-xs text-red-600
                      hover:underline disabled:opacity-50"
                  >
                    Reset to default
                  </button>
                )}
              </div>
            </div>

            <input
              type="hidden"
              name="avatar"
              value={avatar}
            />

            <FieldError error={state.errors?.avatar?.[0]} />
          </div>

          {/* Resume */}
          <div className="space-y-3">
            <label className="text-sm font-medium">
              Resume
            </label>

            {resume ? (
              <div className="flex items-center gap-3
                rounded-lg border border-border p-4"
              >
                <FileText
                  size={28}
                  className="shrink-0 text-muted"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    Current resume
                  </p>

                  <a
                    href={resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center
                      gap-1 text-xs text-muted hover:underline"
                  >
                    View PDF
                    <ArrowUpRight size={12} />
                  </a>
                </div>

                <button
                  type="button"
                  title="Remove resume"
                  aria-label="Remove resume"
                  disabled={isUploading || isPending}
                  onClick={() => setResume("")}
                  className="rounded p-2 text-muted
                    hover:bg-red-50 hover:text-red-600
                    disabled:opacity-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed
                border-border p-5 text-center
                text-sm text-muted"
              >
                No resume uploaded.
              </div>
            )}

            <MediaUpload
              kind="resume"
              label={resume ? "Replace resume" : "Upload resume"}
              onUpload={setResume}
              onUploadingChange={setResumeUploading}
              disabled={isPending || avatarUploading}
            />

            <input
              type="hidden"
              name="resume"
              value={resume}
            />

            <FieldError error={state.errors?.resume?.[0]} />
          </div>

          <p className="text-xs text-muted">
            Uploaded assets become visible on your portfolio
            after saving your profile.
          </p>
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

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveSocial(social.id, -1)}
                    disabled={index === 0}
                    title="Move up"
                    aria-label={`Move social link ${index + 1} up`}
                    className={moveButtonClass}
                  >
                    <ArrowUp size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSocial(social.id, 1)}
                    disabled={index === socials.length - 1}
                    title="Move down"
                    aria-label={`Move social link ${index + 1} down`}
                    className={moveButtonClass}
                  >
                    <ArrowDown size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSocial(social.id)}
                    title="Remove social link"
                    aria-label={`Remove social link ${index + 1}`}
                    className="rounded p-2 text-muted
                      hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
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
    </form>
  );
}

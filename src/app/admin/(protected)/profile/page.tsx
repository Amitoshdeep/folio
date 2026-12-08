import { Suspense, type ReactNode } from "react";

import type { Metadata } from "next";
import { socialIcons } from "@/lib/social-icons";

import { getAdminProfile } from "@/queries/admin-profile";

import ProfileForm from "./_components/ProfileForm";

export const metadata: Metadata = {
  title: "Manage Profile",
};

async function ProfileContent({ children }: { children: ReactNode }) {
  const profile = await getAdminProfile();

  return (
    <ProfileForm initialValues={profile} socialPlatforms={Object.keys(socialIcons)}>
      {children}
    </ProfileForm>
  );
}

function ProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="space-y-5">
        <div className="h-5 w-40 rounded bg-neutral-200" />

        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 w-24 rounded bg-neutral-200" />
            <div className="h-10 rounded bg-neutral-100" />
          </div>
        ))}

        <div className="space-y-2">
          <div className="h-4 w-16 rounded bg-neutral-200" />
          <div className="h-32 rounded bg-neutral-100" />
        </div>
      </div>

      <div className="space-y-5 border-t border-border pt-6">
        <div className="h-5 w-32 rounded bg-neutral-200" />
        <div className="h-10 rounded bg-neutral-100" />
        <div className="h-10 rounded bg-neutral-100" />
      </div>

      <div className="space-y-4 border-t border-border pt-6">
        <div className="h-5 w-24 rounded bg-neutral-200" />

        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-24 rounded-lg bg-neutral-100"
          />
        ))}
      </div>
    </div>
  );
}

export default function AdminProfilePage() {
  const heading = (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">
        Profile.
      </h1>

      <p className="mt-1 text-sm text-muted">
        Manage your personal information and online presence.
      </p>
    </div>
  );

  return (
    <section>
      <Suspense
        fallback={
          <div className="space-y-6">
            {heading}
            <ProfileSkeleton />
          </div>
        }
      >
        <ProfileContent>{heading}</ProfileContent>
      </Suspense>
    </section>
  );
}

import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { ArrowUpRight, LogOut } from "lucide-react";
import { signOut } from "@/auth";
import { getAdminSession } from "@/lib/authorization";
import AdminNav from "@/components/admin/AdminNav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<p className="p-6">Loading...</p>}>
      <ProtectedLayout>{children}</ProtectedLayout>
    </Suspense>
  );
}

async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="mx-auto max-w-3xl w-full min-h-screen px-6 py-10 flex flex-col gap-8">
      <header className="flex items-center justify-between font-mono text-sm">
        <Link href="/admin" className="font-semibold">
          folio / admin
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1 text-muted hover:text-foreground transition-colors"
          >
            View site
            <ArrowUpRight size={14} />
          </Link>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button
              type="submit"
              title="Sign out"
              aria-label="Sign out"
              className="flex items-center text-muted hover:text-foreground cursor-pointer transition-colors"
            >
              <LogOut size={16} />
            </button>
          </form>
        </div>
      </header>

      <AdminNav />

      <main className="flex flex-col flex-1 gap-8">
        {children}
      </main>

      <footer className="text-xs text-muted font-mono">
        Folio · Administration
      </footer>
    </div>
  );
}
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import { FaGoogle } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { signIn } from "@/auth";
import { getAdminSession } from "@/lib/authorization";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: {
    index: false,
    follow: false,
  },
};

type LoginProps = {
  searchParams: Promise<{ error?: string }>;
};

export default function LoginPage(props: LoginProps) {
  return (
    <Suspense fallback={<p className="p-6">Loading...</p>}>
      <LoginContent {...props} />
    </Suspense>
  );
}

async function LoginContent({ searchParams }: LoginProps) {
  const session = await getAdminSession();
  const { error } = await searchParams;

  if (session) {
    redirect("/admin");
  }

  return (
    <main className="mx-auto max-w-3xl w-full min-h-screen px-6 py-10 flex flex-col">
      <header className="flex items-center justify-between font-mono text-sm">
        <Link href="/" className="font-semibold text-lg">
          amitoshdeep
        </Link>

        <Link
          href="/"
          className="flex items-center gap-1 text-muted hover:text-foreground transition-colors"
        >
          Back to home
          <ArrowUpRight size={14} />
        </Link>
      </header>

      <section className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-sm flex flex-col gap-5">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              Admin access.
            </h1>

            <p className="text-sm text-muted">
              Sign in to manage your portfolio, projects and blogs.
            </p>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error === "AccessDenied"
                ? "This account is not authorized."
                : "Unable to sign in. Please try again."}
            </p>
          )}

          <form
            action={async () => {
              "use server";
              await signIn("google", {
                redirectTo: "/admin",
              });
            }}
          >
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 rounded-md border border-border bg-white py-3 text-sm font-medium hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <FaGoogle size={16} />
              Continue with Google
            </button>
          </form>

          <p className="text-xs text-muted text-center">
            Restricted to authorized administrators.
          </p>
        </div>
      </section>

      <footer className="text-xs text-muted text-center">
        Folio · Administration
      </footer>
    </main>
  );
}
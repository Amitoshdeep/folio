import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/authorization";
import { signOut } from "@/auth";

export default function AdminPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AdminDashboard />
    </Suspense>
  );
}

async function AdminDashboard() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold">
        Admin Dashboard
      </h1>

      <p className="text-muted mt-3">
        Welcome, {session.user?.name}
      </p>

      <p className="text-muted text-sm">
        {session.user?.email}
      </p>

      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <button
          type="submit"
          className="border border-border px-4 py-2 mt-6 cursor-pointer"
        >
          Sign out
        </button>
      </form>
    </main>
  );
}
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/authorization";

export default function AdminPage() {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <section className="flex flex-col gap-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Dashboard.
        </h1>

        <p className="text-sm text-muted">
          Manage your little corner of the internet.
        </p>
      </div>

      <p className="text-sm">
        Welcome back, {session.user?.name}.
      </p>
    </section>
  );
}
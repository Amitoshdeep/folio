import "server-only";

import { auth } from "@/auth";
import { isAdminEmail } from "@/lib/admin-access";

export async function getAdminSession() {
  const session = await auth();

  if (!session || !isAdminEmail(session.user?.email)) {
    return null;
  }

  return session;
}

export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  return session;
}
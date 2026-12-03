import { auth } from "@/auth";

export async function getAdminSession() {
  const session = await auth();

  const adminEmail = process.env.ADMIN_EMAIL
    ?.trim()
    .toLowerCase();

  const userEmail = session?.user?.email
    ?.trim()
    .toLowerCase();

  if (!adminEmail || !userEmail) {
    return null;
  }

  if (userEmail !== adminEmail) {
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
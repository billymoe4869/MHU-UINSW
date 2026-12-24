import { auth } from "@/auth";

export async function requireAdmin() {
  const session = await auth();
  if (!["ADMIN", "SUPER_ADMIN"].includes(session?.user?.role)) {
    throw new Error("Unauthorized");
  }
  return session.user;
}

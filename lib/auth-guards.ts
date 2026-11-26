import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export type AppRole = "user" | "admin";

export async function getCurrentSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function getRequestSession(request: Request) {
  return auth.api.getSession({ headers: request.headers });
}

export async function requireAuth(returnTo?: string) {
  const session = await getCurrentSession();

  if (!session) {
    const params = new URLSearchParams({
      notice: "login-required",
    });

    if (
      returnTo &&
      returnTo.startsWith("/") &&
      !returnTo.startsWith("//")
    ) {
      params.set("callbackUrl", returnTo);
    }

    redirect(`/login?${params.toString()}`);
  }

  return session;
}

export async function requireRole(
  role: AppRole | AppRole[],
  returnTo?: string,
) {
  const session = await requireAuth(returnTo);

  const userRole = (session.user.role ?? "user") as AppRole;
  const allowedRoles = Array.isArray(role) ? role : [role];

  if (!allowedRoles.includes(userRole)) {
    redirect("/?notice=access-denied");
  }

  return session;
}

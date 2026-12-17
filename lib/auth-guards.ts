import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export type AppRole = "user" | "moderator" | "admin";

export interface GuardOptions {
  allowedRoles?: string[];
  requiredRole?: string;
  redirectTo?: string;
  returnTo?: string;
}

export async function getCurrentSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function getRequestSession(request: Request) {
  return auth.api.getSession({ headers: request.headers });
}

export async function requireAuth(optionsOrReturnTo?: GuardOptions | string) {
  const options: GuardOptions =
    typeof optionsOrReturnTo === "string"
      ? { returnTo: optionsOrReturnTo }
      : optionsOrReturnTo || {};

  const {
    allowedRoles = ["admin", "moderator", "user"],
    requiredRole,
    redirectTo = "/login",
    returnTo,
  } = options;

  let session: Awaited<ReturnType<typeof getCurrentSession>> = null;
  try {
    session = await getCurrentSession();
  } catch (err: any) {
    if (err?.digest?.startsWith("NEXT_REDIRECT")) {
      throw err;
    }
    console.error("requireAuth: Failed to get session:", err);
    redirect(redirectTo);
  }

  if (!session?.user) {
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

    redirect(`${redirectTo}?${params.toString()}`);
  }

  if ((session.user as any).banned) {
    redirect(`${redirectTo}?error=banned`);
  }

  const userRole = ((session.user as any).role || "user").toLowerCase();

  if (requiredRole && userRole !== requiredRole.toLowerCase()) {
    redirect(`${redirectTo}?error=unauthorized`);
  }

  if (allowedRoles && allowedRoles.length > 0) {
    const normalizedAllowed = allowedRoles.map((r) => r.toLowerCase());
    if (!normalizedAllowed.includes(userRole)) {
      redirect(`${redirectTo}?error=unauthorized`);
    }
  }

  return session;
}

export async function requireAdminAuth(redirectTo = "/login") {
  return requireAuth({ requiredRole: "admin", redirectTo });
}

export async function requireRole(
  role: AppRole | AppRole[],
  returnTo?: string,
) {
  const allowedRoles = Array.isArray(role) ? role : [role];
  const session = await requireAuth({
    allowedRoles,
    returnTo,
  });

  return session;
}

export async function requireGuest(redirectTo = "/dashboard") {
  try {
    const session = await getCurrentSession();
    if (session?.user) {
      const role = ((session.user as any).role || "user").toLowerCase();
      redirect(role === "admin" || role === "moderator" ? redirectTo : "/");
    }
  } catch (err: any) {
    if (err?.digest?.startsWith("NEXT_REDIRECT")) {
      throw err;
    }
  }
}

import {
  requireAuth as guardRequireAuth,
  requireRole,
  type AppRole,
} from "@/lib/auth-guards";

export async function requireAuth(roles?: AppRole[]) {
  if (roles && roles.length > 0) {
    return requireRole(roles);
  }

  return guardRequireAuth();
}

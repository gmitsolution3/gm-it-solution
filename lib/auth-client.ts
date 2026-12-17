"use client";

import { createAuthClient } from "better-auth/react";
import {
  adminClient,
  inferAdditionalFields,
  jwtClient,
} from "better-auth/client/plugins";

import type { auth } from "@/lib/auth";

const envBaseURL =
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_AUTH_DEV_BASE_URL
    : process.env.NEXT_PUBLIC_AUTH_BASE_URL;

export const authClient = createAuthClient({
  ...(envBaseURL
    ? { baseURL: `${envBaseURL}/api/auth` }
    : typeof window !== "undefined"
      ? { baseURL: window.location.origin }
      : {}),
  plugins: [
    inferAdditionalFields<typeof auth>(),
    adminClient(),
    jwtClient(),
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;

export type Session = typeof authClient.$Infer.Session;

export async function forgetPassword(options: {
  email: string;
  redirectTo?: string;
}): Promise<{ data?: any; error?: { message?: string } | null }> {
  try {
    if (typeof (authClient as any).requestPasswordReset === "function") {
      return await (authClient as any).requestPasswordReset(options);
    }
    if (typeof (authClient as any).forgetPassword === "function") {
      return await (authClient as any).forgetPassword(options);
    }

    const res = await fetch("/api/auth/request-password-reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(options),
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        error: {
          message:
            data.message || data.error || "Failed to send password reset email.",
        },
      };
    }
    return { data, error: null };
  } catch (err: any) {
    return {
      error: {
        message:
          err?.message ||
          "An unexpected error occurred while requesting password reset.",
      },
    };
  }
}

export async function resetPassword(options: {
  newPassword: string;
  token: string;
}): Promise<{ data?: any; error?: { message?: string } | null }> {
  try {
    if (typeof (authClient as any).resetPassword === "function") {
      return await (authClient as any).resetPassword(options);
    }

    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(options),
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        error: {
          message: data.message || data.error || "Failed to reset password.",
        },
      };
    }
    return { data, error: null };
  } catch (err: any) {
    return {
      error: {
        message:
          err?.message ||
          "An unexpected error occurred while resetting password.",
      },
    };
  }
}

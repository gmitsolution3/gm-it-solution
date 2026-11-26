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
  ...(envBaseURL ? { baseURL: `${envBaseURL}/api/auth` } : {}),
  plugins: [
    inferAdditionalFields<typeof auth>(),
    adminClient(),
    jwtClient(),
  ],
});

export type Session = typeof authClient.$Infer.Session;

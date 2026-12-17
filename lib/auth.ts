import "server-only";

import { sendEmail } from "@/lib/email";
import { resetPasswordEmail } from "@/lib/emails/reset-password-email";
import { verificationEmail } from "@/lib/emails/verification-email";
import clientPromise, { getDatabaseName } from "@/lib/mongodb";

import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { admin, bearer } from "better-auth/plugins";
import { ObjectId } from "mongodb";

const client = await clientPromise;
const db = client.db(getDatabaseName());

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, {
    client,
  }),

  user: {
    deleteUser: {
      enabled: true,
    },
    additionalFields: {
      phone: {
        type: "string",
        required: false,
      },
      imagePublicId: {
        type: "string",
        required: false,
      },
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 0,
    disableSessionRefresh: true,
  },

  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    minPasswordLength: 6,
    requireEmailVerification: false,

    sendResetPassword: async ({ user, url }) => {
      const email = resetPasswordEmail({ url });

      void sendEmail({
        to: user.email,
        subject: "Reset your GM IT Solution password",
        text: email.text,
        html: email.html,
      });
    },

    resetPasswordTokenExpiresIn: 60 * 60,
    revokeSessionsOnPasswordReset: true,
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,

    sendVerificationEmail: async ({ user, url }) => {
      const email = verificationEmail({ url });

      void sendEmail({
        to: user.email,
        subject: "Verify your GM IT Solution email",
        text: email.text,
        html: email.html,
      });
    },

    expiresIn: 60 * 60,
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          try {
            const usersCount = await db.collection("user").countDocuments();
            const assignedRole = usersCount === 0 ? "admin" : "user";

            return {
              data: {
                ...user,
                role: assignedRole,
              },
            };
          } catch (err) {
            console.error("Error in user create database hook:", err);
            return { data: user };
          }
        },
      },
    },
    session: {
      create: {
        before: async (session) => {
          let userQuery: Record<string, unknown> = { id: session.userId };
          if (ObjectId.isValid(session.userId)) {
            userQuery = {
              $or: [
                { _id: new ObjectId(session.userId) },
                { id: session.userId },
                { _id: session.userId },
              ],
            };
          }

          const user = await db.collection("user").findOne(userQuery);

          if (!user) {
            throw new APIError("FORBIDDEN", {
              message: "Account not found.",
            });
          }

          if (user.banned) {
            throw new APIError("FORBIDDEN", {
              message: `Account Banned: ${
                user.banReason ||
                "Your account has been suspended by an administrator."
              }`,
            });
          }

          return { data: session };
        },
      },
    },
  },

  plugins: [
    admin({
      adminRoles: ["admin"],
      defaultRole: "user",
      bannedUserMessage:
        "Your account has been banned. Please contact GM IT Solution support if you believe this is a mistake.",
    }),
    bearer(),
    nextCookies(),
  ],
});

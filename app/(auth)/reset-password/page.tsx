import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reset Password | GM IT Solution",
  description: "Create a new password for your GM IT Solution account.",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{
    token?: string;
    error?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <section
      aria-labelledby="reset-password-heading"
      className="relative flex min-h-screen items-center bg-background px-4 py-10 sm:px-6"
    >
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl md:grid-cols-[0.85fr_1.15fr]">
        <aside className="flex flex-col justify-between bg-slate-900 p-8 text-white sm:p-10">
          <div>
            <Link href="/" className="inline-block mb-8">
              <Image
                src="/logo.png"
                alt="GM IT Solution"
                width={140}
                height={48}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-sky-400">
              Account Recovery
            </p>
            <h1
              id="reset-password-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Choose a new password and get back in.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Create a new secure password for your GM IT Solution account and continue using your account.
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to login
            </Link>
          </div>
        </aside>

        <div className="flex items-center p-8 sm:p-10">
          <div className="w-full">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
              Reset Password
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Create a new password
            </h2>
            <p className="mt-2 mb-7 text-sm text-muted-foreground">
              Choose a new password for your GM IT Solution account.
            </p>

            <ResetPasswordForm
              token={params.token}
              initialError={
                params.error === "INVALID_TOKEN"
                  ? "This password reset link is invalid or has expired."
                  : null
              }
            />

            <div className="mt-6 border-t pt-5 text-center">
              <Link
                href="/login"
                className="text-sm font-semibold text-primary hover:underline"
              >
                ← Back to login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

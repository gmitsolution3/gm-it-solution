import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Forgot Password | GM IT Solution",
  description: "Reset your GM IT Solution account password.",
  robots: { index: false, follow: false },
};

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{
    callbackUrl?: string;
  }>;
}) {
  const params = await searchParams;
  const loginUrl = params.callbackUrl
    ? `/login?callbackUrl=${encodeURIComponent(params.callbackUrl)}`
    : "/login";

  return (
    <section
      aria-labelledby="forgot-password-heading"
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
              id="forgot-password-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Let&apos;s get you back in.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Enter the email address connected to your GM IT Solution account and we&apos;ll help you reset your password.
            </p>
          </div>

          <div className="mt-8">
            <Link
              href={loginUrl}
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
              Forgot your password?
            </h2>
            <p className="mt-2 mb-7 text-sm text-muted-foreground">
              Enter your email and we&apos;ll send you a link to reset your password.
            </p>
            <ForgotPasswordForm callbackUrl={params.callbackUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}

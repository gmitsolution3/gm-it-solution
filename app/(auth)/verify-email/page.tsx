import { VerifyEmailCard } from "@/components/auth/VerifyEmailCard";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Verify Your Email | GM IT Solution",
  description: "Verify your email address to activate your GM IT Solution account.",
  robots: { index: false, follow: false },
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{
    email?: string;
    callbackUrl?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <section
      aria-labelledby="verify-email-heading"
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
              Almost There
            </p>
            <h1
              id="verify-email-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              One small step before you get started.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Verify your email address to activate your GM IT Solution account and continue.
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </aside>

        <div className="flex items-center p-8 sm:p-10">
          <VerifyEmailCard
            email={params.email}
            callbackUrl={params.callbackUrl}
          />
        </div>
      </div>
    </section>
  );
}

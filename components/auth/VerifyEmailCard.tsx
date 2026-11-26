"use client";

import { CheckCircle2, Loader2, Mail, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { authClient } from "@/lib/auth-client";
import { getSafeRedirectUrl } from "@/lib/redirects";
import { notify } from "@/utils";

type VerifyEmailCardProps = {
  email?: string;
  callbackUrl?: string;
};

export function VerifyEmailCard({ email, callbackUrl }: VerifyEmailCardProps) {
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleResend = async () => {
    if (!email || countdown > 0 || isResending) return;

    setIsResending(true);
    try {
      const targetRedirect = getSafeRedirectUrl(callbackUrl);
      const { error } = await authClient.sendVerificationEmail({
        email,
        callbackURL: targetRedirect,
      });

      if (error) {
        notify.error(error.message || "Failed to resend verification email.");
        return;
      }

      notify.success("Verification email resent. Please check your inbox.");
      setCountdown(60);
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch {
      notify.error("Failed to resend verification email. Please try again later.");
    } finally {
      setIsResending(false);
    }
  };

  const loginUrl = callbackUrl
    ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
    : "/login";

  return (
    <div className="w-full text-center">
      <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary">
        <Mail className="h-7 w-7" />
      </div>

      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
        Email Verification
      </p>

      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Verify your email
      </h2>

      <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
        {email ? (
          <>
            We sent a verification link to{" "}
            <strong className="font-semibold text-foreground">{email}</strong>.
          </>
        ) : (
          "We sent a verification link to your email address."
        )}
      </p>

      <p className="mx-auto mt-2 max-w-md text-xs text-muted-foreground">
        Click the link inside the email to activate your account. You will be
        automatically logged in and redirected to your destination.
      </p>

      {callbackUrl && (
        <div className="mx-auto mt-4 max-w-sm rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs text-primary">
          <div className="flex items-center justify-center gap-1.5 font-semibold">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>Redirect destination saved</span>
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            You will return directly to your intended page once verified.
          </p>
        </div>
      )}

      <div className="mt-7 flex flex-col items-center justify-center gap-3 border-t pt-6 sm:flex-row">
        <Link
          href={loginUrl}
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Back to login
        </Link>

        {email && (
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending || countdown > 0}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border bg-background px-6 text-sm font-semibold transition hover:border-primary hover:text-primary disabled:opacity-60"
          >
            {isResending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Resending...
              </>
            ) : countdown > 0 ? (
              `Resend in ${countdown}s`
            ) : (
              <>
                <RefreshCw className="h-3.5 w-3.5" />
                Resend email
              </>
            )}
          </button>
        )}
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Didn&apos;t receive the email? Check your spam or junk folder.
      </p>
    </div>
  );
}

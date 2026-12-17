"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgetPassword } from "@/lib/auth-client";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm({ callbackUrl }: { callbackUrl?: string }) {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loginUrl = callbackUrl
    ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
    : "/login";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startResendTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setResendCooldown(60);
    timerRef.current = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  async function onSubmit(values: ForgotPasswordFormValues) {
    setServerError(null);

    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/reset-password`
        : "/reset-password";

    const { error } = await forgetPassword({
      email: values.email,
      redirectTo,
    });

    if (error) {
      setServerError(error.message || "Unable to process your request.");
      return;
    }

    setSubmittedEmail(values.email);
    startResendTimer();
  }

  async function handleResend() {
    if (!submittedEmail || resendCooldown > 0 || isResending) return;
    setIsResending(true);
    setServerError(null);

    try {
      const redirectTo =
        typeof window !== "undefined"
          ? `${window.location.origin}/reset-password`
          : "/reset-password";

      const { error } = await forgetPassword({
        email: submittedEmail,
        redirectTo,
      });

      if (error) {
        setServerError(error.message || "Unable to resend reset link.");
        return;
      }

      startResendTimer();
    } finally {
      setIsResending(false);
    }
  }

  if (submittedEmail) {
    return (
      <section className="text-center">
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary text-2xl font-bold">
          ✓
        </div>
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
          Email Sent
        </p>
        <h2 className="text-2xl font-bold tracking-tight">Check your email</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
          If an account exists for{" "}
          <span className="font-medium text-foreground">{submittedEmail}</span>,
          we&apos;ve sent instructions to reset your password.
        </p>

        {serverError && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-xs text-destructive"
          >
            {serverError}
          </p>
        )}

        <div className="mt-7 flex flex-col items-center gap-3 border-t pt-6 sm:flex-row sm:justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={handleResend}
            disabled={resendCooldown > 0 || isResending}
            className="h-11 rounded-full px-6 text-sm font-semibold cursor-pointer"
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${isResending ? "animate-spin" : ""}`}
            />
            {resendCooldown > 0
              ? `Resend in ${resendCooldown}s`
              : isResending
                ? "Resending..."
                : "Resend reset link"}
          </Button>

          <Link
            href={loginUrl}
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Return to login
          </Link>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Didn&apos;t receive the email? Check your spam or junk folder.
        </p>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <fieldset disabled={isSubmitting} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="forgot-password-email">Email address</Label>
          <Input
            id="forgot-password-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
            className="h-11"
          />
          {errors.email && (
            <p role="alert" className="text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        {serverError && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-xs text-destructive"
          >
            {serverError}
          </p>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full rounded-full font-semibold"
        >
          {isSubmitting ? "Sending..." : "Send reset link"}
        </Button>
      </fieldset>

      <div className="text-center">
        <Link
          href={loginUrl}
          className="text-sm font-semibold text-primary hover:underline"
        >
          ← Back to login
        </Link>
      </div>
    </form>
  );
}

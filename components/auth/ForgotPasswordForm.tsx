"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm({ callbackUrl }: { callbackUrl?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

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

  async function onSubmit(values: ForgotPasswordFormValues) {
    setServerError(null);

    const { error } = await authClient.requestPasswordReset({
      email: values.email,
      redirectTo: "/reset-password",
    });

    if (error) {
      setServerError(error.message || "Unable to process your request.");
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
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
          If an account exists for that email address, we&apos;ve sent instructions to reset your password.
        </p>
        <div className="mt-7 border-t pt-6">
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

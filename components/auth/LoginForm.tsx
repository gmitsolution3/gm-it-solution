"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { AuthShell } from "@/components/auth/AuthShell";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient, useSession } from "@/lib/auth-client";
import { getSafeRedirectUrl } from "@/lib/redirects";
import { notify } from "@/utils";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm({
  callbackUrl,
  notice,
}: {
  callbackUrl?: string;
  notice?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (session?.user) {
      router.push(
        callbackUrl
          ? getSafeRedirectUrl(callbackUrl, "/dashboard")
          : "/dashboard",
      );
    }
  }, [session, router, callbackUrl]);

  useEffect(() => {
    const errorParam = searchParams.get("error");
    if (errorParam === "unauthorized") {
      setServerError(
        "You are not authorized to access that resource. Please contact an administrator.",
      );
    } else if (errorParam === "banned") {
      setServerError("Your account has been suspended by an administrator.");
    } else if (errorParam === "notfound") {
      setServerError("Account not found. Please register first.");
    }
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const rememberMe = watch("rememberMe");

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);

    try {
      const { data, error } = await authClient.signIn.email({
        email: values.email,
        password: values.password,
        rememberMe: Boolean(values.rememberMe),
      });

      if (error) {
        if (error.code === "EMAIL_NOT_VERIFIED") {
          const verifyUrl = callbackUrl
            ? `/verify-email?email=${encodeURIComponent(values.email)}&callbackUrl=${encodeURIComponent(callbackUrl)}`
            : `/verify-email?email=${encodeURIComponent(values.email)}`;
          notify.error("Please verify your email address before logging in.");
          router.push(verifyUrl);
          return;
        }

        const message =
          error.code === "BANNED_USER"
            ? "Your account has been banned. Please contact GM IT Solution support if you believe this is a mistake."
            : error.code === "INVALID_EMAIL_OR_PASSWORD"
              ? "Invalid email or password."
              : error.message || "Unable to sign in. Please try again.";

        setServerError(message);
        notify.error(message);
        return;
      }

      notify.success("Logged in successfully.");
      const defaultDestination = "/dashboard";
      router.push(
        callbackUrl
          ? getSafeRedirectUrl(callbackUrl, defaultDestination)
          : defaultDestination,
      );
      router.refresh();
    } catch {
      const message = "Unable to sign in. Please try again.";
      setServerError(message);
      notify.error(message);
    }
  }

  return (
    <AuthShell
      headingId="login-heading"
      eyebrow="Welcome Back"
      titlePrefix="Sign in to"
      titleHighlight="GM IT Solution"
      description="Access your workspace, track active deliverables, and collaborate directly with our engineering team."
      securityTitle="Protected Access"
      securityDescription="Email verification and role-based access control keep your account and project data secure."
      highlights={[
        "Direct dashboard & project milestone access",
        "Encrypted sessions with verified account protection",
        "Dedicated support from our Dhaka engineering studio",
      ]}
    >
      <header className="mb-7">
        <p className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-brand">
          Account Login
        </p>
        <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-[1.85rem]">
          Sign in to your{" "}
          <span className="font-serif font-semibold italic text-hl-text">
            account
          </span>
        </h2>
        <p className="mt-1.5 text-sm text-body">
          Enter your email and password below to continue.
        </p>
      </header>

      {notice === "login-required" && (
        <div className="mb-5 rounded-[14px] border border-brand/25 bg-brand/[0.08] px-4 py-3 text-sm font-medium text-heading">
          Please sign in to access that page.
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
        aria-busy={isSubmitting}
      >
        <fieldset disabled={isSubmitting} className="space-y-5">
          <div className="space-y-1.5">
            <Label
              htmlFor="login-email"
              className="text-xs font-semibold uppercase tracking-[0.04em] text-heading"
            >
              Email address
            </Label>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
              className="h-11 rounded-[14px] border-line bg-surface px-4 text-sm text-heading placeholder:text-subtle/70 focus-visible:border-brand focus-visible:ring-brand/20"
            />
            {errors.email && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label
                htmlFor="login-password"
                className="text-xs font-semibold uppercase tracking-[0.04em] text-heading"
              >
                Password
              </Label>
              <Link
                href={
                  callbackUrl
                    ? `/forgot-password?callbackUrl=${encodeURIComponent(callbackUrl)}`
                    : "/forgot-password"
                }
                className="text-xs font-semibold text-subtle transition-colors hover:text-brand"
              >
                Forgot password?
              </Link>
            </div>

            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Your password"
                aria-invalid={Boolean(errors.password)}
                {...register("password")}
                className="h-11 rounded-[14px] border-line bg-surface px-4 pr-11 text-sm text-heading placeholder:text-subtle/70 focus-visible:border-brand focus-visible:ring-brand/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-subtle transition-colors hover:text-heading"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {errors.password && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <Checkbox
              id="login-remember"
              checked={Boolean(rememberMe)}
              onCheckedChange={(checked) =>
                setValue("rememberMe", checked === true)
              }
              className="cursor-pointer"
            />
            <Label
              htmlFor="login-remember"
              className="cursor-pointer text-xs font-medium text-body select-none"
            >
              Remember me
            </Label>
          </div>

          {serverError && (
            <div
              role="alert"
              className="rounded-[14px] border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {serverError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[image:var(--grad)] px-6 font-heading text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(8,111,179,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-12px_rgba(8,111,179,0.65)] disabled:pointer-events-none disabled:opacity-60"
          >
            <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
            {!isSubmitting && (
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            )}
          </button>
        </fieldset>

        <p className="pt-2 text-center text-sm text-body">
          Don&apos;t have an account?{" "}
          <Link
            href={
              callbackUrl
                ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
                : "/register"
            }
            className="font-semibold text-brand transition-colors hover:underline"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

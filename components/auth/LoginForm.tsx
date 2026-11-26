"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { getSafeRedirectUrl } from "@/lib/redirects";
import { notify } from "@/utils";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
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
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);

    try {
      const { data, error } = await authClient.signIn.email({
        email: values.email,
        password: values.password,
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
      const defaultDestination =
        data?.user?.role === "admin" ? "/admin-dashboard" : "/";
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
    <section
      aria-labelledby="login-heading"
      className="relative flex min-h-screen items-center bg-background px-4 py-10 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl md:grid-cols-[0.85fr_1.15fr]"
      >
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
              Welcome Back
            </p>
            <h1
              id="login-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Sign in to GM IT Solution
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Access your account, manage projects, and collaborate with our team.
            </p>

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
              <div>
                <h2 className="text-sm font-semibold">Protected Access</h2>
                <p className="mt-1 text-xs text-slate-300">
                  Email verification and role-based access control keep your workspace secure.
                </p>
              </div>
            </div>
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

        <div className="p-8 sm:p-10">
          <header className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
              Account Login
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Enter your email and password below to continue.
            </p>
          </header>

          {notice === "login-required" && (
            <div className="mb-5 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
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
              <div className="space-y-2">
                <Label htmlFor="login-email">Email address</Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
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

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <Label htmlFor="login-password">Password</Label>
                  <Link
                    href={
                      callbackUrl
                        ? `/forgot-password?callbackUrl=${encodeURIComponent(callbackUrl)}`
                        : "/forgot-password"
                    }
                    className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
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
                    className="h-11 pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
                  <p role="alert" className="text-xs text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                >
                  {serverError}
                </div>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 w-full rounded-full font-semibold"
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </fieldset>

            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href={
                  callbackUrl
                    ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
                    : "/register"
                }
                className="font-semibold text-primary hover:underline"
              >
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </motion.div>
    </section>
  );
}

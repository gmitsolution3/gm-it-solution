"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { AuthShell } from "@/components/auth/AuthShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { getSafeRedirectUrl } from "@/lib/redirects";
import { notify } from "@/utils";

const passwordRules = {
  minLength: (password: string) => password.length >= 8,
  uppercase: (password: string) => /[A-Z]/.test(password),
  lowercase: (password: string) => /[a-z]/.test(password),
  number: (password: string) => /\d/.test(password),
  special: (password: string) => /[^A-Za-z0-9]/.test(password),
};

const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters.")
      .max(100, "Name is too long."),
    email: z.string().email("Please enter a valid email address."),
    phone: z
      .string()
      .min(7, "Please enter a valid phone number.")
      .max(30, "Phone number is too long."),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(128, "Password is too long.")
      .refine(
        passwordRules.uppercase,
        "Password must contain at least one uppercase letter.",
      )
      .refine(
        passwordRules.lowercase,
        "Password must contain at least one lowercase letter.",
      )
      .refine(
        passwordRules.number,
        "Password must contain at least one number.",
      )
      .refine(
        passwordRules.special,
        "Password must contain at least one special character.",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

const passwordRequirements = [
  {
    key: "minLength",
    label: "At least 8 characters",
    test: passwordRules.minLength,
  },
  {
    key: "uppercase",
    label: "One uppercase letter",
    test: passwordRules.uppercase,
  },
  {
    key: "lowercase",
    label: "One lowercase letter",
    test: passwordRules.lowercase,
  },
  { key: "number", label: "One number", test: passwordRules.number },
  {
    key: "special",
    label: "One special character",
    test: passwordRules.special,
  },
] as const;

export function RegisterForm({ callbackUrl }: { callbackUrl?: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password", "");
  const passwordChecks = passwordRequirements.map((req) => ({
    ...req,
    passed: req.test(password),
  }));
  const passedCount = passwordChecks.filter((req) => req.passed).length;

  const strengthLabel =
    passedCount === 0
      ? ""
      : passedCount <= 2
        ? "Weak password"
        : passedCount <= 4
          ? "Good password"
          : "Strong password";

  const strengthWidth =
    passedCount === 0
      ? "0%"
      : passedCount <= 2
        ? "25%"
        : passedCount <= 4
          ? "70%"
          : "100%";

  async function onSubmit(values: RegisterFormValues) {
    setServerError(null);

    const { error } = await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      phone: values.phone,
    });

    if (error) {
      const message =
        error.message || "Unable to create your account. Please try again.";
      setServerError(message);
      notify.error(message);
      return;
    }

    const loginRes = await authClient.signIn.email({
      email: values.email,
      password: values.password,
    });

    if (loginRes.error) {
      notify.success("Account created. Please sign in to continue.");
      router.push(
        callbackUrl
          ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
          : "/login",
      );
      router.refresh();
      return;
    }

    notify.success("Account created! Entering workspace...");
    router.push(
      callbackUrl
        ? getSafeRedirectUrl(callbackUrl, "/dashboard")
        : "/dashboard",
    );
    router.refresh();
  }

  return (
    <AuthShell
      headingId="register-heading"
      eyebrow="Join GM IT Solution"
      titlePrefix="Create your"
      titleHighlight="account"
      description="Set up your workspace to manage inquiries, follow project milestones, and connect with our team."
      securityTitle="Verified Accounts"
      securityDescription="We send a quick verification email right after signup to keep every account protected."
      highlights={[
        "Quick onboarding in under a minute",
        "Strong password checks & encrypted auth",
        "Seamless access across web & project tools",
      ]}
    >
      <header className="mb-6">
        <p className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-brand">
          Create Account
        </p>
        <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-[1.85rem]">
          Get started with{" "}
          <span className="font-serif font-semibold italic text-hl-text">
            our studio
          </span>
        </h2>
        <p className="mt-1.5 text-sm text-body">
          Enter your details below to create your account.
        </p>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
        noValidate
        aria-busy={isSubmitting}
      >
        <fieldset disabled={isSubmitting} className="space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="register-name"
              className="text-xs font-semibold uppercase tracking-[0.04em] text-heading"
            >
              Full name
            </Label>
            <Input
              id="register-name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
              className="h-11 rounded-[14px] border-line bg-surface px-4 text-sm text-heading placeholder:text-subtle/70 focus-visible:border-brand focus-visible:ring-brand/20"
            />
            {errors.name && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="register-email"
                className="text-xs font-semibold uppercase tracking-[0.04em] text-heading"
              >
                Email address
              </Label>
              <Input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
                className="h-11 rounded-[14px] border-line bg-surface px-4 text-sm text-heading placeholder:text-subtle/70 focus-visible:border-brand focus-visible:ring-brand/20"
              />
              {errors.email && (
                <p
                  role="alert"
                  className="text-xs font-medium text-destructive"
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="register-phone"
                className="text-xs font-semibold uppercase tracking-[0.04em] text-heading"
              >
                Phone number
              </Label>
              <Input
                id="register-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+880 1XXX XXXXXX"
                aria-invalid={Boolean(errors.phone)}
                {...register("phone")}
                className="h-11 rounded-[14px] border-line bg-surface px-4 text-sm text-heading placeholder:text-subtle/70 focus-visible:border-brand focus-visible:ring-brand/20"
              />
              {errors.phone && (
                <p
                  role="alert"
                  className="text-xs font-medium text-destructive"
                >
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="register-password"
              className="text-xs font-semibold uppercase tracking-[0.04em] text-heading"
            >
              Password
            </Label>
            <div className="relative">
              <Input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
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

            {password.length > 0 && (
              <div className="rounded-[14px] border border-line bg-surface p-3">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-subtle">
                    Password strength
                  </span>
                  <span
                    className={
                      passedCount === 5
                        ? "font-semibold text-success"
                        : passedCount >= 3
                          ? "font-semibold text-brand"
                          : "font-semibold text-destructive"
                    }
                  >
                    {strengthLabel}
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-line">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      passedCount === 5
                        ? "bg-success"
                        : passedCount >= 3
                          ? "bg-brand"
                          : "bg-destructive"
                    }`}
                    style={{ width: strengthWidth }}
                  />
                </div>

                <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                  {passwordChecks.map((req) => (
                    <div
                      key={req.key}
                      className={`flex items-center gap-1.5 text-xs ${
                        req.passed ? "font-medium text-success" : "text-subtle"
                      }`}
                    >
                      <span
                        className={`grid size-3.5 shrink-0 place-items-center rounded-full ${
                          req.passed
                            ? "bg-success/15 text-success"
                            : "bg-line text-transparent"
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {req.label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {errors.password && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="register-confirm-password"
              className="text-xs font-semibold uppercase tracking-[0.04em] text-heading"
            >
              Confirm password
            </Label>
            <div className="relative">
              <Input
                id="register-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Confirm your password"
                aria-invalid={Boolean(errors.confirmPassword)}
                {...register("confirmPassword")}
                className="h-11 rounded-[14px] border-line bg-surface px-4 pr-11 text-sm text-heading placeholder:text-subtle/70 focus-visible:border-brand focus-visible:ring-brand/20"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-subtle transition-colors hover:text-heading"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                aria-pressed={showConfirmPassword}
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {errors.confirmPassword.message}
              </p>
            )}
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
            <span>
              {isSubmitting ? "Creating account..." : "Create Account"}
            </span>
            {!isSubmitting && (
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            )}
          </button>
        </fieldset>

        <p className="pt-2 text-center text-sm text-body">
          Already have an account?{" "}
          <Link
            href={
              callbackUrl
                ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                : "/login"
            }
            className="font-semibold text-brand transition-colors hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

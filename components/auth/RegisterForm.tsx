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
      .refine(passwordRules.uppercase, "Password must contain at least one uppercase letter.")
      .refine(passwordRules.lowercase, "Password must contain at least one lowercase letter.")
      .refine(passwordRules.number, "Password must contain at least one number.")
      .refine(passwordRules.special, "Password must contain at least one special character."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

const passwordRequirements = [
  { key: "minLength", label: "At least 8 characters", test: passwordRules.minLength },
  { key: "uppercase", label: "One uppercase letter", test: passwordRules.uppercase },
  { key: "lowercase", label: "One lowercase letter", test: passwordRules.lowercase },
  { key: "number", label: "One number", test: passwordRules.number },
  { key: "special", label: "One special character", test: passwordRules.special },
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
    const targetRedirect = getSafeRedirectUrl(callbackUrl);

    const { error } = await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      phone: values.phone,
      callbackURL: targetRedirect,
    });

    if (error) {
      const message =
        error.message || "Unable to create your account. Please try again.";
      setServerError(message);
      notify.error(message);
      return;
    }

    notify.success("Account created! Please verify your email.");
    const verifyUrl = callbackUrl
      ? `/verify-email?email=${encodeURIComponent(values.email)}&callbackUrl=${encodeURIComponent(callbackUrl)}`
      : `/verify-email?email=${encodeURIComponent(values.email)}`;
    router.push(verifyUrl);
    router.refresh();
  }

  return (
    <section
      aria-labelledby="register-heading"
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
              Join GM IT Solution
            </p>
            <h1
              id="register-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Create Your Account
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Get started with our digital solutions and manage your account seamlessly.
            </p>

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
              <div>
                <h2 className="text-sm font-semibold">Verified Accounts</h2>
                <p className="mt-1 text-xs text-slate-300">
                  We send a quick verification link to keep every account protected.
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
              Create Account
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Get started with GM IT Solution
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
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
                <Label htmlFor="register-name">Full name</Label>
                <Input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  {...register("name")}
                  className="h-11"
                />
                {errors.name && (
                  <p role="alert" className="text-xs text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="register-email">Email address</Label>
                  <Input
                    id="register-email"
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

                <div className="space-y-1.5">
                  <Label htmlFor="register-phone">Phone number</Label>
                  <Input
                    id="register-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+880 1XXX XXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    {...register("phone")}
                    className="h-11"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="register-password">Password</Label>
                <div className="relative">
                  <Input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a password"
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

                {password.length > 0 && (
                  <div className="pt-1.5">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-muted-foreground">
                        Password strength
                      </span>
                      <span
                        className={
                          passedCount === 5
                            ? "font-semibold text-green-600"
                            : passedCount >= 3
                              ? "font-semibold text-primary"
                              : "font-semibold text-destructive"
                        }
                      >
                        {strengthLabel}
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          passedCount === 5
                            ? "bg-green-500"
                            : passedCount >= 3
                              ? "bg-primary"
                              : "bg-destructive"
                        }`}
                        style={{ width: strengthWidth }}
                      />
                    </div>

                    <div className="mt-2.5 grid gap-1 sm:grid-cols-2">
                      {passwordChecks.map((req) => (
                        <div
                          key={req.key}
                          className={`flex items-center gap-1.5 text-xs ${
                            req.passed ? "text-green-600" : "text-muted-foreground"
                          }`}
                        >
                          <span
                            className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full text-[9px] font-bold ${
                              req.passed ? "bg-green-100" : "bg-muted"
                            }`}
                          >
                            {req.passed ? "✓" : ""}
                          </span>
                          {req.label}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {errors.password && (
                  <p role="alert" className="text-xs text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="register-confirm-password">Confirm password</Label>
                <div className="relative">
                  <Input
                    id="register-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Confirm your password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    {...register("confirmPassword")}
                    className="h-11 pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
                  <p role="alert" className="text-xs text-destructive">
                    {errors.confirmPassword.message}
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
                {isSubmitting ? "Creating account..." : "Create account"}
              </Button>
            </fieldset>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href={
                  callbackUrl
                    ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                    : "/login"
                }
                className="font-semibold text-primary hover:underline"
              >
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </motion.div>
    </section>
  );
}

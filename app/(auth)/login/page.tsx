import { LoginForm } from "@/components/auth/LoginForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | GM IT Solution",
  description: "Sign in to your GM IT Solution account.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    callbackUrl?: string;
    from?: string;
    notice?: string;
  }>;
}) {
  const params = await searchParams;
  const callbackUrl = params.callbackUrl ?? params.from;

  return (
    <LoginForm callbackUrl={callbackUrl} notice={params.notice} />
  );
}

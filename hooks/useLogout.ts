"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { notify } from "@/utils";

export default function useLogout() {
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      notify.error(error.message || "Failed to log out");
      return;
    }

    notify.success("Logout successful!");
    router.push("/");
    router.refresh();
  };

  return { handleLogout };
}

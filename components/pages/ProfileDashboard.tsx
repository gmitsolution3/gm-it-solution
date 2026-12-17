"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  Calendar,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Key,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  Trash2,
  User as UserIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProfileSkeleton } from "@/components/features/profile/ProfileSkeleton";
import type { User } from "@/types/auth";

interface ProfileDashboardProps {
  user?: User | null;
}

interface UserProfileData {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  image: string | null;
  imagePublicId: string | null;
  createdAt: string;
  updatedAt: string;
}

const profileSchema = z.object({
  name: z
    .string()
    .min(1, "Full name is required")
    .max(100, "Name is too long"),
  phone: z.string(),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters long"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "New password and confirm password do not match",
    path: ["confirmPassword"],
  });

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function ProfileDashboard({
  user: initialUser,
}: ProfileDashboardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [avatarLoading, setAvatarLoading] = useState(false);

  const [avatarFeedback, setAvatarFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [profileFeedback, setProfileFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: initialUser?.name || "",
      phone: (initialUser as any)?.phone || "",
    },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/user/profile", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.user) {
          setProfile(data.user);
          profileForm.reset({
            name: data.user.name || "",
            phone: data.user.phone || "",
          });
        }
      } catch {
        // Fallback to initialUser
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [profileForm]);

  const handleAvatarUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarFeedback(null);
    setAvatarLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/user/avatar", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to upload avatar");

      setProfile((prev) =>
        prev
          ? { ...prev, image: data.image, imagePublicId: data.imagePublicId }
          : prev,
      );
      setAvatarFeedback({
        type: "success",
        message: data.message || "Avatar updated.",
      });
    } catch (err: any) {
      setAvatarFeedback({
        type: "error",
        message: err?.message || "Failed to upload avatar.",
      });
    } finally {
      setAvatarLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAvatarRemove = async () => {
    setAvatarFeedback(null);
    setAvatarLoading(true);
    try {
      const res = await fetch("/api/user/avatar", { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to remove avatar");

      setProfile((prev) =>
        prev ? { ...prev, image: null, imagePublicId: null } : prev,
      );
      setAvatarFeedback({
        type: "success",
        message: data.message || "Avatar removed.",
      });
    } catch (err: any) {
      setAvatarFeedback({
        type: "error",
        message: err?.message || "Failed to remove avatar.",
      });
    } finally {
      setAvatarLoading(false);
    }
  };

  const onProfileSubmit = async (values: ProfileFormValues) => {
    setProfileFeedback(null);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update profile");

      setProfile((prev) => (prev ? { ...prev, ...data.user } : data.user));
      setProfileFeedback({
        type: "success",
        message: "Profile updated successfully.",
      });
    } catch (err: any) {
      setProfileFeedback({
        type: "error",
        message: err?.message || "Failed to update profile.",
      });
    }
  };

  const onPasswordSubmit = async (values: PasswordFormValues) => {
    setPasswordFeedback(null);
    try {
      const res = await fetch("/api/user/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to change password");

      passwordForm.reset();
      setPasswordFeedback({
        type: "success",
        message: data.message || "Password changed successfully.",
      });
    } catch (err: any) {
      setPasswordFeedback({
        type: "error",
        message: err?.message || "Failed to change password.",
      });
    }
  };

  if (loading && !profile) {
    return <ProfileSkeleton />;
  }

  const displayName = profile?.name || initialUser?.name || "User";
  const displayEmail = profile?.email || initialUser?.email || "";
  const displayRole =
    profile?.role || (initialUser as any)?.role || "user";
  const displayImage = profile?.image ?? initialUser?.image ?? null;
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
          <span className="h-2 w-2 rounded-full bg-brand" />
          <span>Account</span>
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
          My Profile
        </h1>
        <p className="text-sm text-body">
          Manage your personal details, avatar, and account security.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: Avatar & Summary */}
        <Card className="rounded-2xl border border-line bg-surface-card p-6 h-fit">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              {displayImage ? (
                <img
                  src={displayImage}
                  alt={displayName}
                  className="h-24 w-24 rounded-2xl object-cover border border-line"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-brand text-white text-2xl font-bold">
                  {initials}
                </div>
              )}
              {avatarLoading && (
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/40">
                  <Loader2 className="h-5 w-5 animate-spin text-white" />
                </div>
              )}
            </div>

            <h2 className="mt-4 font-heading text-lg font-bold text-heading">
              {displayName}
            </h2>
            <p className="text-xs text-subtle">{displayEmail}</p>

            <Badge className="mt-2 bg-brand/10 text-brand border-brand/20 capitalize">
              <ShieldCheck className="h-3 w-3 mr-1" />
              {displayRole}
            </Badge>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />

            <div className="mt-5 flex w-full gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={avatarLoading}
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 rounded-xl border-line text-xs cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5 mr-1.5" />
                Upload Photo
              </Button>
              {displayImage && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={avatarLoading}
                  onClick={handleAvatarRemove}
                  className="rounded-xl border-danger/30 text-danger hover:bg-danger/10 text-xs cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>

            {avatarFeedback && (
              <p
                className={`mt-3 text-xs ${
                  avatarFeedback.type === "success"
                    ? "text-success"
                    : "text-danger"
                }`}
              >
                {avatarFeedback.message}
              </p>
            )}

            <div className="mt-6 w-full border-t border-line pt-4 space-y-2 text-left text-xs">
              <div className="flex items-center justify-between text-subtle">
                <span className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </span>
                <span className="text-heading truncate max-w-40">
                  {displayEmail}
                </span>
              </div>
              <div className="flex items-center justify-between text-subtle">
                <span className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" />
                  Phone
                </span>
                <span className="text-heading">
                  {profile?.phone || "Not set"}
                </span>
              </div>
              {profile?.createdAt && (
                <div className="flex items-center justify-between text-subtle">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    Member Since
                  </span>
                  <span className="text-heading tabular-nums">
                    {new Date(profile.createdAt).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Right: Forms */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-2xl border border-line bg-surface-card">
            <CardHeader className="border-b border-line pb-4">
              <CardTitle className="flex items-center gap-2 text-base font-semibold text-heading">
                <UserIcon className="h-4 w-4 text-brand" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form
                onSubmit={profileForm.handleSubmit(onProfileSubmit)}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-heading">
                      Full Name
                    </Label>
                    <Input
                      {...profileForm.register("name")}
                      className="rounded-xl border-line bg-surface"
                    />
                    {profileForm.formState.errors.name && (
                      <p className="text-xs text-danger">
                        {profileForm.formState.errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-heading">
                      Phone Number
                    </Label>
                    <Input
                      {...profileForm.register("phone")}
                      placeholder="+880 1XXX-XXXXXX"
                      className="rounded-xl border-line bg-surface"
                    />
                  </div>
                </div>

                {profileFeedback && (
                  <div
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                      profileFeedback.type === "success"
                        ? "border-success/30 bg-success/10 text-success"
                        : "border-danger/30 bg-danger/10 text-danger"
                    }`}
                  >
                    {profileFeedback.type === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0" />
                    )}
                    <span>{profileFeedback.message}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={profileForm.formState.isSubmitting}
                    className="rounded-xl bg-brand hover:bg-brand-soft text-white text-xs px-5 cursor-pointer"
                  >
                    {profileForm.formState.isSubmitting && (
                      <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                    )}
                    Save Changes
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card">
            <CardHeader className="border-b border-line pb-4">
              <CardTitle className="flex items-center gap-2 text-base font-semibold text-heading">
                <Key className="h-4 w-4 text-brand" />
                Change Password
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form
                onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-heading">
                    Current Password
                  </Label>
                  <div className="relative">
                    <Input
                      type={showCurrentPassword ? "text" : "password"}
                      placeholder="******"
                      {...passwordForm.register("currentPassword")}
                      className="rounded-xl border-line bg-surface pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-subtle hover:text-heading cursor-pointer"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {passwordForm.formState.errors.currentPassword && (
                    <p className="text-xs text-danger">
                      {passwordForm.formState.errors.currentPassword.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-heading">
                      New Password
                    </Label>
                    <div className="relative">
                      <Input
                        type={showNewPassword ? "text" : "password"}
                        placeholder="******"
                        {...passwordForm.register("newPassword")}
                        className="rounded-xl border-line bg-surface pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-subtle hover:text-heading cursor-pointer"
                      >
                        {showNewPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {passwordForm.formState.errors.newPassword && (
                      <p className="text-xs text-danger">
                        {passwordForm.formState.errors.newPassword.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-heading">
                      Confirm New Password
                    </Label>
                    <div className="relative">
                      <Input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="******"
                        {...passwordForm.register("confirmPassword")}
                        className="rounded-xl border-line bg-surface pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-subtle hover:text-heading cursor-pointer"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {passwordForm.formState.errors.confirmPassword && (
                      <p className="text-xs text-danger">
                        {passwordForm.formState.errors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                </div>

                {passwordFeedback && (
                  <div
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                      passwordFeedback.type === "success"
                        ? "border-success/30 bg-success/10 text-success"
                        : "border-danger/30 bg-danger/10 text-danger"
                    }`}
                  >
                    {passwordFeedback.type === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0" />
                    )}
                    <span>{passwordFeedback.message}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={passwordForm.formState.isSubmitting}
                    className="rounded-xl bg-brand hover:bg-brand-soft text-white text-xs px-5 cursor-pointer"
                  >
                    {passwordForm.formState.isSubmitting && (
                      <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                    )}
                    Update Password
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Ban,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  MoreVertical,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useSession } from "@/lib/auth-client";
import { UserDetailSheet } from "./UserDetailSheet";

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  emailVerified?: boolean;
  role: string;
  phone?: string;
  image?: string | null;
  imagePublicId?: string | null;
  banned: boolean;
  banReason?: string | null;
  banExpires?: string | null;
  createdAt: string;
  updatedAt: string;
}

export function UserManagementSystem() {
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialSearch = searchParams?.get("search") || "";
  const initialRole = (searchParams?.get("role") as any) || "all";
  const initialStatus = (searchParams?.get("status") as any) || "all";

  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [roleFilter, setRoleFilter] = useState<
    "all" | "admin" | "moderator" | "user"
  >(initialRole);
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "banned" | "pending"
  >(initialStatus);

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (roleFilter !== "all") params.set("role", roleFilter);
    if (statusFilter !== "all") params.set("status", statusFilter);

    const qs = params.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", newUrl);
  }, [searchQuery, roleFilter, statusFilter, pathname]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [banModalUser, setBanModalUser] = useState<ManagedUser | null>(null);
  const [banReason, setBanReason] = useState("");
  const [banDays, setBanDays] = useState<number | "permanent">("permanent");

  const [deleteModalUser, setDeleteModalUser] =
    useState<ManagedUser | null>(null);
  const [detailModalUser, setDetailModalUser] = useState<ManagedUser | null>(
    null,
  );

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch users");
      setUsers(data.users || []);
    } catch (err: any) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not load users from server",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const showToast = (type: "success" | "error", message: string) => {
    setFeedback({ type, message });
    setTimeout(() => {
      setFeedback((prev) => (prev?.message === message ? null : prev));
    }, 4500);
  };

  const handleUpdateRole = async (
    userId: string,
    newRole: "admin" | "moderator" | "user",
  ) => {
    setIsProcessing(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role: newRole }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Role update failed");

      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)),
      );
      setDetailModalUser((prev) =>
        prev && prev.id === userId ? { ...prev, role: newRole } : prev,
      );
      showToast("success", data.message || `Role updated to ${newRole}`);
    } catch (err: any) {
      showToast("error", err?.message || "Failed to update role");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!banModalUser) return;
    setIsProcessing(true);

    try {
      const payload: Record<string, any> = {
        userId: banModalUser.id,
        action: "ban",
        banReason: banReason.trim() || "Suspended by administrator",
      };
      if (banDays !== "permanent") {
        payload.banExpiresInDays = Number(banDays);
      }

      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to ban user");

      setUsers((prev) =>
        prev.map((u) =>
          u.id === banModalUser.id
            ? { ...u, banned: true, banReason: payload.banReason }
            : u,
        ),
      );
      setDetailModalUser((prev) =>
        prev && prev.id === banModalUser.id
          ? { ...prev, banned: true, banReason: payload.banReason }
          : prev,
      );
      showToast("success", data.message || "User banned successfully");
      setBanModalUser(null);
      setBanReason("");
    } catch (err: any) {
      showToast("error", err?.message || "Failed to ban user");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUnban = async (userId: string) => {
    setIsProcessing(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action: "unban" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to unban user");

      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? { ...u, banned: false, banReason: null, banExpires: null }
            : u,
        ),
      );
      setDetailModalUser((prev) =>
        prev && prev.id === userId
          ? { ...prev, banned: false, banReason: null, banExpires: null }
          : prev,
      );
      showToast("success", data.message || "User unbanned");
    } catch (err: any) {
      showToast("error", err?.message || "Failed to unban user");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!deleteModalUser) return;
    setIsProcessing(true);

    try {
      const res = await fetch(`/api/admin/users?userId=${deleteModalUser.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete user");

      setUsers((prev) => prev.filter((u) => u.id !== deleteModalUser.id));
      if (detailModalUser?.id === deleteModalUser.id) {
        setDetailModalUser(null);
      }
      showToast("success", data.message || "User deleted permanently");
      setDeleteModalUser(null);
    } catch (err: any) {
      showToast("error", err?.message || "Failed to delete user");
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        !searchQuery.trim() ||
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase());

      const normRole = (u.role || "user").toLowerCase();
      const matchesRole = roleFilter === "all" || normRole === roleFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "banned" && u.banned) ||
        (statusFilter === "active" &&
          !u.banned &&
          (normRole === "admin" || normRole === "moderator")) ||
        (statusFilter === "pending" && !u.banned && normRole === "user");

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      admins: users.filter((u) => u.role === "admin").length,
      moderators: users.filter((u) => u.role === "moderator").length,
      banned: users.filter((u) => u.banned).length,
    };
  }, [users]);

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-success/30 bg-success/10 text-success"
              : "border-danger/30 bg-danger/10 text-danger"
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="cursor-pointer opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl border border-line bg-surface-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-subtle">Total Users</span>
            <Users className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-2 font-heading text-2xl font-semibold text-heading tabular-nums">
            {stats.total}
          </p>
        </Card>
        <Card className="rounded-2xl border border-line bg-surface-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-subtle">
              Administrators
            </span>
            <ShieldCheck className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-2 font-heading text-2xl font-semibold text-heading tabular-nums">
            {stats.admins}
          </p>
        </Card>
        <Card className="rounded-2xl border border-line bg-surface-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-subtle">Moderators</span>
            <UserCheck className="h-4 w-4 text-hl" />
          </div>
          <p className="mt-2 font-heading text-2xl font-semibold text-heading tabular-nums">
            {stats.moderators}
          </p>
        </Card>
        <Card className="rounded-2xl border border-line bg-surface-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-subtle">Suspended</span>
            <Ban className="h-4 w-4 text-danger" />
          </div>
          <p className="mt-2 font-heading text-2xl font-semibold text-heading tabular-nums">
            {stats.banned}
          </p>
        </Card>
      </div>

      {/* Filters & Toolbar */}
      <Card className="rounded-2xl border border-line bg-surface-card p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-subtle" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email"
              className="pl-9 h-10 rounded-xl border-line bg-surface text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={roleFilter}
              onValueChange={(v) => setRoleFilter(v as any)}
            >
              <SelectTrigger className="w-36 h-10 rounded-xl border-line bg-surface text-xs">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="moderator">Moderator</SelectItem>
                <SelectItem value="user">Standard User</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v as any)}
            >
              <SelectTrigger className="w-36 h-10 rounded-xl border-line bg-surface text-xs">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active Staff</SelectItem>
                <SelectItem value="pending">Standard</SelectItem>
                <SelectItem value="banned">Banned</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={fetchUsers}
              disabled={loading}
              className="h-10 rounded-xl border-line text-xs cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>
          </div>
        </div>
      </Card>

      {/* Users Table */}
      <Card className="rounded-2xl border border-line bg-surface-card overflow-hidden p-0 gap-0">
        {loading ? (
          <div className="p-6 space-y-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-12 w-full rounded-xl" />
            ))}
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-12 text-center">
            <Users className="h-8 w-8 text-subtle mx-auto mb-2" />
            <p className="text-sm font-medium text-heading">No users found</p>
            <p className="text-xs text-subtle mt-1">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-surface/60 border-line">
                  <TableHead className="text-xs font-semibold text-subtle">
                    User
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-subtle">
                    Role
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-subtle">
                    Status
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-subtle">
                    Joined
                  </TableHead>
                  <TableHead className="text-right text-xs font-semibold text-subtle">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((u) => {
                  const isSelf = u.id === currentUserId;
                  const role = (u.role || "user").toLowerCase();
                  const initials = (u.name || "U")
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();

                  return (
                    <TableRow
                      key={u.id}
                      onClick={() => setDetailModalUser(u)}
                      className="cursor-pointer hover:bg-surface/60 border-line transition-colors"
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {u.image ? (
                            <img
                              src={u.image}
                              alt={u.name}
                              className="h-9 w-9 rounded-lg object-cover border border-line shrink-0"
                            />
                          ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand text-xs font-bold shrink-0">
                              {initials}
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm font-medium text-heading truncate">
                                {u.name}
                              </span>
                              {isSelf && (
                                <Badge className="bg-brand/10 text-brand border-brand/20 text-[10px]">
                                  You
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-subtle truncate">
                              {u.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={
                            role === "admin"
                              ? "bg-brand/10 text-brand border-brand/20 capitalize"
                              : role === "moderator"
                                ? "bg-hl/10 text-hl-text border-hl/20 capitalize"
                                : "bg-card-2 text-body capitalize"
                          }
                        >
                          {role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {u.banned ? (
                          <Badge className="bg-danger/10 text-danger border-danger/20">
                            Banned
                          </Badge>
                        ) : role === "user" ? (
                          <Badge
                            variant="secondary"
                            className="bg-surface text-subtle"
                          >
                            <Clock className="h-3 w-3 mr-1" />
                            Standard
                          </Badge>
                        ) : (
                          <Badge className="bg-success/10 text-success border-success/20">
                            Active
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-subtle tabular-nums">
                        {new Date(u.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </TableCell>
                      <TableCell
                        className="text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              className="h-8 w-8 rounded-lg text-subtle hover:text-heading cursor-pointer"
                            >
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuLabel className="text-xs">
                              Manage Account
                            </DropdownMenuLabel>
                            <DropdownMenuItem
                              onClick={() => setDetailModalUser(u)}
                            >
                              <Info className="h-3.5 w-3.5 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            {!isSelf && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuGroup>
                                  <DropdownMenuItem
                                    disabled={isProcessing || role === "admin"}
                                    onClick={() =>
                                      handleUpdateRole(u.id, "admin")
                                    }
                                  >
                                    Make Admin
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    disabled={
                                      isProcessing || role === "moderator"
                                    }
                                    onClick={() =>
                                      handleUpdateRole(u.id, "moderator")
                                    }
                                  >
                                    Make Moderator
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    disabled={isProcessing || role === "user"}
                                    onClick={() =>
                                      handleUpdateRole(u.id, "user")
                                    }
                                  >
                                    Set Standard User
                                  </DropdownMenuItem>
                                </DropdownMenuGroup>
                                <DropdownMenuSeparator />
                                {u.banned ? (
                                  <DropdownMenuItem
                                    onClick={() => handleUnban(u.id)}
                                    className="text-success"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5 mr-2" />
                                    Unban Account
                                  </DropdownMenuItem>
                                ) : (
                                  <DropdownMenuItem
                                    onClick={() => setBanModalUser(u)}
                                    className="text-amber-700"
                                  >
                                    <Ban className="h-3.5 w-3.5 mr-2" />
                                    Ban Account
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem
                                  onClick={() => setDeleteModalUser(u)}
                                  className="text-danger"
                                >
                                  <Trash2 className="h-3.5 w-3.5 mr-2" />
                                  Delete Permanently
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>

      {/* Detail Drawer */}
      <UserDetailSheet
        user={detailModalUser}
        isOpen={Boolean(detailModalUser)}
        onClose={() => setDetailModalUser(null)}
        currentUserId={currentUserId}
        onUpdateRole={handleUpdateRole}
        onOpenBanModal={(u) => setBanModalUser(u)}
        onUnbanUser={(id) => handleUnban(id)}
        onOpenDeleteModal={(u) => setDeleteModalUser(u)}
        isProcessing={isProcessing}
      />

      {/* Ban Modal */}
      {banModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <Card className="w-full max-w-md rounded-2xl border border-line bg-surface-card p-6 shadow-xl">
            <h3 className="font-heading text-lg font-bold text-heading">
              Suspend {banModalUser.name}
            </h3>
            <p className="text-xs text-subtle mt-1">
              Active sessions will be revoked immediately.
            </p>
            <form onSubmit={handleBanSubmit} className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium">Reason</Label>
                <Input
                  value={banReason}
                  onChange={(e) => setBanReason(e.target.value)}
                  placeholder="Suspended by administrator"
                  className="rounded-xl border-line bg-surface"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium">Duration</Label>
                <Select
                  value={String(banDays)}
                  onValueChange={(v) =>
                    setBanDays(v === "permanent" ? "permanent" : Number(v))
                  }
                >
                  <SelectTrigger className="rounded-xl border-line bg-surface">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">7 Days</SelectItem>
                    <SelectItem value="30">30 Days</SelectItem>
                    <SelectItem value="permanent">Permanent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setBanModalUser(null)}
                  className="rounded-xl border-line"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isProcessing}
                  className="rounded-xl bg-danger hover:bg-danger/90 text-white"
                >
                  {isProcessing && (
                    <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                  )}
                  Confirm Ban
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Delete Modal */}
      {deleteModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <Card className="w-full max-w-md rounded-2xl border border-line bg-surface-card p-6 shadow-xl">
            <h3 className="font-heading text-lg font-bold text-heading">
              Delete {deleteModalUser.name}?
            </h3>
            <p className="text-xs text-body mt-2">
              This permanently removes the user account, sessions, and linked
              authentication credentials. This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDeleteModalUser(null)}
                className="rounded-xl border-line"
              >
                Cancel
              </Button>
              <Button
                type="button"
                disabled={isProcessing}
                onClick={handleDeleteUser}
                className="rounded-xl bg-danger hover:bg-danger/90 text-white"
              >
                {isProcessing && (
                  <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                )}
                Delete User
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

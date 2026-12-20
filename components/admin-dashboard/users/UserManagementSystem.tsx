"use client";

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
import { Pagination } from "@/components/ui/pagination";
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
import { notify } from "@/utils";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  Ban,
  CheckCircle2,
  Clock,
  Info,
  MoreVertical,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import BanUserModal from "./BanUserModal";
import DeleteUserModal from "./DeleteUserModal";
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

interface UsersMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface UsersStats {
  total: number;
  admins: number;
  moderators: number;
  banned: number;
}

type RoleFilter = "all" | "admin" | "moderator" | "user";
type StatusFilter = "all" | "active" | "banned" | "pending";
type SortOption = "newest" | "oldest" | "name-asc" | "name-desc";

export function UserManagementSystem() {
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialPage = Math.max(1, Number(searchParams?.get("page")) || 1);
  const initialLimit = Math.min(
    50,
    Math.max(1, Number(searchParams?.get("limit")) || 10),
  );
  const initialSearch = searchParams?.get("search") || "";
  const initialRole = (searchParams?.get("role") as RoleFilter) || "all";
  const initialStatus = (searchParams?.get("status") as StatusFilter) || "all";
  const initialSort = (searchParams?.get("sort") as SortOption) || "newest";

  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [meta, setMeta] = useState<UsersMeta>({
    page: initialPage,
    limit: initialLimit,
    total: 0,
    totalPages: 1,
  });
  const [stats, setStats] = useState<UsersStats>({
    total: 0,
    admins: 0,
    moderators: 0,
    banned: 0,
  });
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>(initialRole);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(initialStatus);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);

  const isFirstFilterRender = useRef(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false;
      return;
    }
    setPage(1);
  }, [debouncedSearch, roleFilter, statusFilter, sortBy]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (limit !== 10) params.set("limit", String(limit));
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (roleFilter !== "all") params.set("role", roleFilter);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (sortBy !== "newest") params.set("sort", sortBy);

    const qs = params.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", newUrl);
  }, [page, limit, debouncedSearch, roleFilter, statusFilter, sortBy, pathname]);

  const [isProcessing, setIsProcessing] = useState(false);

  const [banModalUser, setBanModalUser] = useState<ManagedUser | null>(null);
  const [banReason, setBanReason] = useState("");
  const [banDays, setBanDays] = useState<number | "permanent">("permanent");

  const [deleteModalUser, setDeleteModalUser] =
    useState<ManagedUser | null>(null);
  const [detailModalUser, setDetailModalUser] = useState<ManagedUser | null>(
    null,
  );

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("page", String(page));
      params.set("limit", String(limit));
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (roleFilter !== "all") params.set("role", roleFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (sortBy !== "newest") params.set("sort", sortBy);

      const res = await fetch(`/api/admin/users?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch users");

      setUsers(data.users || []);
      if (data.meta) {
        setMeta(data.meta);
      } else {
        setMeta({
          page,
          limit,
          total: data.total ?? (data.users?.length || 0),
          totalPages: Math.max(
            1,
            Math.ceil((data.total ?? (data.users?.length || 0)) / limit),
          ),
        });
      }
      if (data.stats) {
        setStats(data.stats);
      }
    } catch (err: any) {
      notify.error(err?.message || "Could not load users from server");
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, roleFilter, statusFilter, sortBy]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const hasActiveFilters =
    Boolean(debouncedSearch) ||
    roleFilter !== "all" ||
    statusFilter !== "all" ||
    sortBy !== "newest";

  const handleClearFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setRoleFilter("all");
    setStatusFilter("all");
    setSortBy("newest");
    setPage(1);
  };

  const handleUpdateRole = useCallback(
    async (userId: string, newRole: "admin" | "moderator" | "user") => {
      setIsProcessing(true);
      try {
        const res = await fetch("/api/admin/users", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, role: newRole }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Role update failed");

        setDetailModalUser((prev) =>
          prev && prev.id === userId ? { ...prev, role: newRole } : prev,
        );
        notify.success(data.message || `Role updated to ${newRole}`);
        await fetchUsers();
      } catch (err: any) {
        notify.error(err?.message || "Failed to update role");
      } finally {
        setIsProcessing(false);
      }
    },
    [fetchUsers],
  );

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

      setDetailModalUser((prev) =>
        prev && prev.id === banModalUser.id
          ? { ...prev, banned: true, banReason: payload.banReason }
          : prev,
      );
      notify.success(data.message || "User banned successfully");
      setBanModalUser(null);
      setBanReason("");
      await fetchUsers();
    } catch (err: any) {
      notify.error(err?.message || "Failed to ban user");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUnban = useCallback(
    async (userId: string) => {
      setIsProcessing(true);
      try {
        const res = await fetch("/api/admin/users", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, action: "unban" }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to unban user");

        setDetailModalUser((prev) =>
          prev && prev.id === userId
            ? { ...prev, banned: false, banReason: null, banExpires: null }
            : prev,
        );
        notify.success(data.message || "User unbanned");
        await fetchUsers();
      } catch (err: any) {
        notify.error(err?.message || "Failed to unban user");
      } finally {
        setIsProcessing(false);
      }
    },
    [fetchUsers],
  );

  const handleDeleteUser = async () => {
    if (!deleteModalUser) return;
    setIsProcessing(true);

    try {
      const res = await fetch(`/api/admin/users?userId=${deleteModalUser.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete user");

      if (detailModalUser?.id === deleteModalUser.id) {
        setDetailModalUser(null);
      }
      notify.success(data.message || "User deleted permanently");
      setDeleteModalUser(null);
      await fetchUsers();
    } catch (err: any) {
      notify.error(err?.message || "Failed to delete user");
    } finally {
      setIsProcessing(false);
    }
  };

  const columns = useMemo<ColumnDef<ManagedUser>[]>(
    () => [
      {
        accessorKey: "name",
        header: "User",
        cell: ({ row }) => {
          const u = row.original;
          const isSelf = u.id === currentUserId;
          const initials = (u.name || "U")
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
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
                <p className="text-xs text-subtle truncate">{u.email}</p>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "role",
        header: "Role",
        cell: ({ row }) => {
          const role = (row.original.role || "user").toLowerCase();
          return (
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
          );
        },
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => {
          const u = row.original;
          const role = (u.role || "user").toLowerCase();

          if (u.banned) {
            return (
              <Badge className="bg-danger/10 text-danger border-danger/20">
                Banned
              </Badge>
            );
          }
          if (role === "user") {
            return (
              <Badge variant="secondary" className="bg-surface text-subtle">
                <Clock className="h-3 w-3 mr-1" />
                Standard
              </Badge>
            );
          }
          return (
            <Badge className="bg-success/10 text-success border-success/20">
              Active
            </Badge>
          );
        },
      },
      {
        accessorKey: "createdAt",
        header: "Joined",
        cell: ({ row }) => (
          <span className="text-xs text-subtle tabular-nums">
            {new Date(row.original.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        cell: ({ row }) => {
          const u = row.original;
          const isSelf = u.id === currentUserId;
          const role = (u.role || "user").toLowerCase();

          return (
            <div
              className="flex justify-end"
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
                  <DropdownMenuItem onClick={() => setDetailModalUser(u)}>
                    <Info className="h-3.5 w-3.5 mr-2" />
                    View Details
                  </DropdownMenuItem>
                  {!isSelf && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          disabled={isProcessing || role === "admin"}
                          onClick={() => handleUpdateRole(u.id, "admin")}
                        >
                          Make Admin
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          disabled={isProcessing || role === "moderator"}
                          onClick={() => handleUpdateRole(u.id, "moderator")}
                        >
                          Make Moderator
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          disabled={isProcessing || role === "user"}
                          onClick={() => handleUpdateRole(u.id, "user")}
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
            </div>
          );
        },
      },
    ],
    [currentUserId, isProcessing, handleUpdateRole, handleUnban],
  );

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-subtle">Total Users</p>
              <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                {stats.total}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-xs text-subtle tabular-nums">
            Showing {users.length} on page {meta.page} of {meta.totalPages}
          </p>
        </Card>

        <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-subtle">Administrators</p>
              <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                {stats.admins}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-xs text-subtle">
            Full studio &amp; user access
          </p>
        </Card>

        <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-subtle">Moderators</p>
              <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                {stats.moderators}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hl/20 bg-hl/10 text-hl">
              <UserCheck className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-xs text-subtle">
            Content &amp; team management
          </p>
        </Card>

        <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-subtle">Suspended</p>
              <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                {stats.banned}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-danger/20 bg-danger/10 text-danger">
              <Ban className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-xs text-subtle">
            Access revoked accounts
          </p>
        </Card>
      </div>

      {/* Filters & Toolbar */}
      <Card className="rounded-2xl border border-line bg-surface-card p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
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
              onValueChange={(v) => setRoleFilter(v as RoleFilter)}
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
              onValueChange={(v) => setStatusFilter(v as StatusFilter)}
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

            <Select
              value={sortBy}
              onValueChange={(v) => setSortBy(v as SortOption)}
            >
              <SelectTrigger className="w-40 h-10 rounded-xl border-line bg-surface text-xs">
                <ArrowUpDown className="h-3.5 w-3.5 mr-1.5 text-subtle" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="name-asc">Name (A–Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z–A)</SelectItem>
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                className="h-10 rounded-xl text-xs text-subtle hover:text-heading cursor-pointer"
              >
                <X className="h-3.5 w-3.5 mr-1" />
                Clear
              </Button>
            )}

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
        ) : table.getRowModel().rows.length === 0 ? (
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
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow
                    key={headerGroup.id}
                    className="bg-surface/60 border-line hover:bg-transparent"
                  >
                    {headerGroup.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        className="text-xs font-semibold text-subtle"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    onClick={() => setDetailModalUser(row.original)}
                    className="cursor-pointer hover:bg-surface/60 border-line transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>

      {/* Pagination */}
      <Pagination
        page={meta.page}
        totalPages={meta.totalPages}
        total={meta.total}
        limit={limit}
        pageSizeOptions={[5, 10, 20, 50]}
        onPageChange={(newPage) => setPage(newPage)}
        onLimitChange={(newLimit) => {
          setLimit(newLimit);
          setPage(1);
        }}
        isLoading={loading}
        itemLabel="users"
      />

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
      <BanUserModal
        user={banModalUser}
        banReason={banReason}
        setBanReason={setBanReason}
        banDays={banDays}
        setBanDays={setBanDays}
        onClose={() => setBanModalUser(null)}
        onSubmit={handleBanSubmit}
        isProcessing={isProcessing}
      />

      {/* Delete Modal */}
      <DeleteUserModal
        user={deleteModalUser}
        onClose={() => setDeleteModalUser(null)}
        onConfirm={handleDeleteUser}
        isProcessing={isProcessing}
      />
    </div>
  );
}

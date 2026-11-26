"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Ban,
  Calendar,
  CheckCircle2,
  Crown,
  Mail,
  MoreHorizontal,
  Search,
  Shield,
  Trash2,
  User,
} from "lucide-react";
import Swal from "sweetalert2";
import TableLoader from "@/components/admin-dashboard/loaders/TableLoader";
import { authClient } from "@/lib/auth-client";
import { formatDate, getUserInitials, notify } from "@/utils";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  phone: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  role: "user" | "admin";
  banned: boolean;
  banReason: string | null;
  banExpires: string | null;
}

export default function AdminUsersPage() {
  const { data: session } = authClient.useSession();
  const currentUserId = session?.user?.id;

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);

  const fetchUsers = useCallback(async (query = "") => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({ limit: "50", offset: "0" });
      if (query.trim()) params.set("search", query.trim());

      const res = await fetch(`/api/admin/users?${params.toString()}`, {
        cache: "no-store",
      });
      const json = await res.json();

      if (!res.ok) {
        notify.error(json.message || "Failed to load users.");
        return;
      }

      setUsers(json.users ?? []);
      setTotal(json.total ?? 0);
    } catch {
      notify.error("Failed to load users.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchUsers(search);
    }, 250);
    return () => clearTimeout(timer);
  }, [search, fetchUsers]);

  const handleRoleChange = async (user: AdminUser) => {
    const newRole = user.role === "admin" ? "user" : "admin";
    const result = await Swal.fire({
      title: "Are you sure?",
      text:
        newRole === "admin"
          ? `Make "${user.name}" an admin? They will have full access to the admin panel.`
          : `Remove admin privileges from "${user.name}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#232156",
      cancelButtonColor: "#d33",
      confirmButtonText:
        newRole === "admin" ? "Yes, make admin!" : "Yes, remove admin!",
    });

    if (!result.isConfirmed) return;

    setIsMutating(true);
    try {
      const { error } = await authClient.admin.setRole({
        userId: user.id,
        role: newRole,
      });

      if (error) {
        notify.error(error.message || "Failed to update user role.");
        return;
      }

      notify.success(
        `${user.name || user.email} is now ${newRole === "admin" ? "an admin" : "a user"}.`,
      );
      await fetchUsers(search);
    } finally {
      setIsMutating(false);
    }
  };

  const handleBanToggle = async (user: AdminUser) => {
    if (user.banned) {
      const result = await Swal.fire({
        title: "Unban user?",
        text: `Restore account access for "${user.name}"?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#232156",
        confirmButtonText: "Yes, unban",
      });

      if (!result.isConfirmed) return;

      setIsMutating(true);
      try {
        const { error } = await authClient.admin.unbanUser({
          userId: user.id,
        });
        if (error) {
          notify.error(error.message || "Failed to unban user.");
          return;
        }
        notify.success(`${user.name} has been unbanned.`);
        await fetchUsers(search);
      } finally {
        setIsMutating(false);
      }
      return;
    }

    const result = await Swal.fire({
      title: "Ban user?",
      text: `Provide a reason for banning "${user.name}"`,
      input: "text",
      inputPlaceholder: "Reason for ban (optional)",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Ban user",
    });

    if (!result.isConfirmed) return;

    setIsMutating(true);
    try {
      const { error } = await authClient.admin.banUser({
        userId: user.id,
        banReason: result.value || "Violation of terms",
      });
      if (error) {
        notify.error(error.message || "Failed to ban user.");
        return;
      }
      notify.success(`${user.name} has been banned.`);
      await fetchUsers(search);
    } finally {
      setIsMutating(false);
    }
  };

  const handleDelete = async (user: AdminUser) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `You won't be able to revert deleting "${user.name}"!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#232156",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    setIsMutating(true);
    try {
      const { error } = await authClient.admin.removeUser({
        userId: user.id,
      });

      if (error) {
        notify.error(error.message || "Failed to delete user.");
        return;
      }

      notify.success("User deleted successfully.");
      await fetchUsers(search);
    } finally {
      setIsMutating(false);
    }
  };

  const columns: ColumnDef<AdminUser>[] = [
    {
      accessorKey: "name",
      header: "User",
      size: 260,
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-muted">
            <AvatarFallback className="bg-primary/10 text-primary">
              {getUserInitials(row.original.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="font-semibold truncate">{row.original.name}</div>
            <div className="text-xs text-muted-foreground truncate flex items-center gap-1 mt-0.5">
              <Mail className="h-3 w-3 shrink-0" />
              {row.original.email}
            </div>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "role",
      header: "Role & Status",
      size: 160,
      cell: ({ row }) => (
        <div className="flex flex-wrap items-center gap-2">
          {row.original.role === "admin" && (
            <Crown className="h-3.5 w-3.5 text-yellow-500" />
          )}
          <Badge
            variant={row.original.role === "admin" ? "default" : "secondary"}
            className="capitalize"
          >
            {row.original.role}
          </Badge>
          {row.original.banned && (
            <Badge variant="destructive">Banned</Badge>
          )}
        </div>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Joined",
      size: 150,
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5 text-sm">
          <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <span>
            {row.original.createdAt
              ? formatDate(row.original.createdAt)
              : "N/A"}
          </span>
        </div>
      ),
    },
    {
      id: "actions",
      header: "",
      size: 80,
      cell: ({ row }) => {
        const isCurrentUser = row.original.id === currentUserId;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                disabled={isMutating}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />

              <DropdownMenuItem
                onSelect={() => void handleRoleChange(row.original)}
                disabled={isMutating || isCurrentUser}
              >
                {row.original.role === "user" ? (
                  <>
                    <Crown className="h-4 w-4 mr-2" />
                    Make Admin
                  </>
                ) : (
                  <>
                    <Shield className="h-4 w-4 mr-2" />
                    Remove Admin
                  </>
                )}
              </DropdownMenuItem>

              <DropdownMenuItem
                onSelect={() => void handleBanToggle(row.original)}
                disabled={isMutating || isCurrentUser}
              >
                {row.original.banned ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Unban User
                  </>
                ) : (
                  <>
                    <Ban className="h-4 w-4 mr-2" />
                    Ban User
                  </>
                )}
              </DropdownMenuItem>

              <DropdownMenuSeparator />
              <DropdownMenuItem
                onSelect={() => void handleDelete(row.original)}
                className="text-destructive"
                disabled={isMutating || isCurrentUser}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete user
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <section className="container mx-auto px-5 lg:px-0 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Users
          </h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            Manage registered users, roles, and account status
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="pl-9"
            />
          </div>
          <Badge variant="outline" className="px-3 py-1.5 text-sm shrink-0">
            Total: {total}
          </Badge>
        </div>
      </div>

      {isLoading ? (
        <TableLoader />
      ) : (
        <Card className="overflow-hidden border shadow-sm p-0">
          <div className="overflow-x-auto">
            <Table className="table-fixed w-full">
              <TableHeader className="bg-muted/50">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow
                    key={headerGroup.id}
                    className="hover:bg-transparent"
                  >
                    {headerGroup.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        style={{ width: header.getSize() }}
                        className="h-11 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider"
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
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      className="hover:bg-muted/50 transition-colors border-b last:border-0"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          style={{ width: cell.column.getSize() }}
                          className="px-6 py-4"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-60 text-center"
                    >
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                          <User className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">
                            No users found
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            Users will appear here once they register
                          </p>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      )}
    </section>
  );
}

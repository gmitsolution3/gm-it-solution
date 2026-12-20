"use client";

import CreateTeamMemberModal from "@/components/admin-dashboard/team-members/CreateTeamMemberModal";
import DeleteTeamMemberModal from "@/components/admin-dashboard/team-members/DeleteTeamMemberModal";
import EditTeamMemberModal from "@/components/admin-dashboard/team-members/EditTeamMemberModal";
import ViewTeamMemberModal from "@/components/admin-dashboard/team-members/ViewTeamMemberModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Linkedin } from "@/components/ui/icons";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { WhatsAppAction } from "@/components/ui/whatsapp-action";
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
import { useDelete } from "@/hooks/swr/useDelete";
import { useFetch } from "@/hooks/swr/useFetch";
import { ITeamMember } from "@/types";
import { notify } from "@/utils";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  Briefcase,
  ExternalLink,
  Eye,
  Globe,
  Link2,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  User,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

interface TeamMemberApiMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  roles?: string[];
  withLinkedinCount?: number;
}

interface TeamMemberApiResponse {
  data: ITeamMember[];
  meta?: TeamMemberApiMeta;
}

type SortOption = "newest" | "oldest" | "name-asc" | "name-desc";

export function TeamMembersManagement() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialPage = Math.max(1, Number(searchParams?.get("page")) || 1);
  const initialLimit = Math.min(
    50,
    Math.max(1, Number(searchParams?.get("limit")) || 10),
  );
  const initialSearch = searchParams?.get("search") || "";
  const initialRole = searchParams?.get("role") || "all";
  const initialSort = (searchParams?.get("sort") as SortOption) || "newest";

  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [roleFilter, setRoleFilter] = useState(initialRole);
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
  }, [debouncedSearch, roleFilter, sortBy]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (limit !== 10) params.set("limit", String(limit));
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (roleFilter !== "all") params.set("role", roleFilter);
    if (sortBy !== "newest") params.set("sort", sortBy);

    const qs = params.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", newUrl);
  }, [page, limit, debouncedSearch, roleFilter, sortBy, pathname]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (roleFilter !== "all") params.set("role", roleFilter);
    if (sortBy !== "newest") params.set("sort", sortBy);
    return `/team-members?${params.toString()}`;
  }, [page, limit, debouncedSearch, roleFilter, sortBy]);

  const { data, isLoading, refetch } =
    useFetch<TeamMemberApiResponse>(queryString);

  const { mutate: deleteMember, isLoading: isDeleting } = useDelete(
    "/team-members",
    {
      revalidateKey: queryString,
    },
  );

  const teamMembers: ITeamMember[] = useMemo(() => data?.data || [], [data]);
  const meta: TeamMemberApiMeta = data?.meta || {
    page,
    limit,
    total: teamMembers.length,
    totalPages: 1,
    roles: [],
    withLinkedinCount: teamMembers.filter((m) => Boolean(m.linkedin)).length,
  };

  const roles = useMemo(() => {
    if (meta.roles && meta.roles.length > 0) {
      return meta.roles;
    }
    const set = new Set<string>();
    teamMembers.forEach((item) => {
      if (item.role) set.add(item.role);
    });
    return Array.from(set).sort();
  }, [meta.roles, teamMembers]);

  const hasActiveFilters =
    Boolean(debouncedSearch) || roleFilter !== "all" || sortBy !== "newest";

  const handleClearFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setRoleFilter("all");
    setSortBy("newest");
    setPage(1);
  };

  const [selectedMember, setSelectedMember] = useState<ITeamMember | null>(
    null,
  );
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [memberToEdit, setMemberToEdit] = useState<ITeamMember | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<ITeamMember | null>(
    null,
  );

  const handleViewMember = (item: ITeamMember) => {
    setSelectedMember(item);
    setIsDetailModalOpen(true);
  };

  const handleEditMember = (item: ITeamMember) => {
    setMemberToEdit(item);
    setIsEditModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!memberToDelete) return;
    try {
      await deleteMember(memberToDelete._id);
      notify.success(`"${memberToDelete.name}" removed from team`);
      setMemberToDelete(null);
      await refetch();
    } catch (error: any) {
      const message =
        error?.message ||
        error?.response?.data?.message ||
        "Failed to delete team member";
      notify.error(message);
    }
  };

  const columns: ColumnDef<ITeamMember>[] = useMemo(
    () => [
      {
        accessorKey: "name",
        header: "Member",
        size: 320,
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="flex items-center gap-3 min-w-0">
              {item.image ? (
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-line bg-surface">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-brand/10 text-brand">
                  <User className="h-4 w-4" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm text-heading truncate">
                  {item.name}
                </p>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "role",
        header: "Role",
        size: 200,
        cell: ({ row }) => (
          <Badge
            variant="secondary"
            className="bg-brand/10 text-brand border-brand/20 font-medium text-[11px]"
          >
            {row.original.role}
          </Badge>
        ),
      },
      {
        id: "links",
        header: "Social & Contact",
        size: 240,
        cell: ({ row }) => {
          const { linkedin, facebook, whatsapp } = row.original;
          if (!linkedin && !facebook && !whatsapp) {
            return <span className="text-xs text-subtle">Not linked</span>;
          }
          return (
            <div
              className="flex flex-wrap items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn Profile"
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2 py-1 text-[11px] text-brand hover:border-brand/40"
                >
                  <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                    <Linkedin />
                  </span>
                  <span>LinkedIn</span>
                </a>
              )}
              {facebook && (
                <a
                  href={facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook Profile"
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2 py-1 text-[11px] text-body hover:text-heading hover:border-brand/40"
                >
                  <Globe className="h-3 w-3 shrink-0" />
                  <span>Facebook</span>
                </a>
              )}
              {whatsapp && (
                <WhatsAppAction number={whatsapp} />
              )}
            </div>
          );
        },
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        size: 130,
        cell: ({ row }) => {
          const item = row.original;

          return (
            <div
              className="flex items-center justify-end gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                variant="ghost"
                size="icon-sm"
                title="View Details"
                onClick={() => handleViewMember(item)}
                className="h-8 w-8 rounded-lg text-subtle hover:text-brand hover:bg-brand/10 cursor-pointer"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Edit Member"
                onClick={() => handleEditMember(item)}
                className="h-8 w-8 rounded-lg text-subtle hover:text-heading hover:bg-surface cursor-pointer"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Delete Member"
                onClick={() => setMemberToDelete(item)}
                disabled={isDeleting}
                className="h-8 w-8 rounded-lg text-subtle hover:text-danger hover:bg-danger/10 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          );
        },
      },
    ],
    [isDeleting],
  );

  const table = useReactTable({
    data: teamMembers,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
              <span className="h-2 w-2 rounded-full bg-brand" />
              <span>Studio Directory</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
              Team Members
            </h1>
            <p className="text-sm text-body">
              Add, update, and organize the team members displayed on your
              website.
            </p>
          </div>

          <Button
            size="lg"
            className="w-full sm:w-auto rounded-full bg-brand hover:bg-brand-soft text-white px-5 gap-1.5 cursor-pointer"
            onClick={() => setIsCreateModalOpen(true)}
            disabled={isDeleting}
          >
            <Plus className="h-4 w-4" />
            Add Team Member
          </Button>
        </div>

        {/* Summary Strip */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  Matching Members
                </p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {meta.total}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
                <Users className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle tabular-nums">
              Showing {teamMembers.length} on page {meta.page} of{" "}
              {meta.totalPages}
            </p>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">Roles</p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {roles.length}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
                <Briefcase className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle">Distinct team positions</p>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  LinkedIn Linked
                </p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {meta.withLinkedinCount ??
                    teamMembers.filter((m) => Boolean(m.linkedin)).length}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hl/20 bg-hl/10 text-hl">
                <Link2 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle">
              Profiles with LinkedIn URL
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
                placeholder="Search by name or role"
                className="pl-9 h-10 rounded-xl border-line bg-surface text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-44 h-10 rounded-xl border-line bg-surface text-xs">
                  <SelectValue placeholder="All Roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {roles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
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
                onClick={() => refetch()}
                disabled={isLoading}
                className="h-10 rounded-xl border-line text-xs cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 mr-1.5 ${isLoading ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>
            </div>
          </div>
        </Card>

        {/* Table */}
        <Card className="overflow-hidden rounded-2xl border border-line bg-surface-card p-0 gap-0">
          {isLoading ? (
            <div className="p-6 space-y-3">
              {[0, 1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-14 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table className="table-fixed w-full">
                <TableHeader className="bg-surface/70">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow
                      key={headerGroup.id}
                      className="hover:bg-transparent border-line"
                    >
                      {headerGroup.headers.map((header) => (
                        <TableHead
                          key={header.id}
                          style={{ width: header.getSize() }}
                          className="h-11 px-6 text-xs font-semibold text-subtle"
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
                        onClick={() => handleViewMember(row.original)}
                        className="cursor-pointer hover:bg-surface/60 transition-colors border-line"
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
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                            <Users className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-base text-heading">
                              No team members found
                            </h3>
                            <p className="text-xs text-subtle mt-1">
                              {debouncedSearch || roleFilter !== "all"
                                ? "Try adjusting your search or filter criteria."
                                : "Get started by adding your first team member."}
                            </p>
                          </div>
                          {!debouncedSearch && roleFilter === "all" && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="mt-1 rounded-xl border-line cursor-pointer"
                              onClick={() => setIsCreateModalOpen(true)}
                              disabled={isDeleting}
                            >
                              Add Team Member
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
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
          isLoading={isLoading}
          itemLabel="members"
        />
      </div>

      <DeleteTeamMemberModal
        member={memberToDelete}
        onClose={() => setMemberToDelete(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      {isCreateModalOpen && (
        <CreateTeamMemberModal
          isModalOpen={isCreateModalOpen}
          setIsModalOpen={setIsCreateModalOpen}
          onSuccess={refetch}
        />
      )}

      {isDetailModalOpen && selectedMember && (
        <ViewTeamMemberModal
          isModalOpen={isDetailModalOpen}
          setIsModalOpen={setIsDetailModalOpen}
          selectedMember={selectedMember}
        />
      )}

      {isEditModalOpen && memberToEdit && (
        <EditTeamMemberModal
          isModalOpen={isEditModalOpen}
          setIsModalOpen={setIsEditModalOpen}
          memberData={memberToEdit}
          onSuccess={refetch}
        />
      )}
    </>
  );
}

export default TeamMembersManagement;

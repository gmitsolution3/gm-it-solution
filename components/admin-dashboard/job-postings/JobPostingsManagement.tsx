"use client";

import CreateJobModal from "@/components/admin-dashboard/job-postings/CreateJobModal";
import DeleteJobModal from "@/components/admin-dashboard/job-postings/DeleteJobModal";
import EditJobModal from "@/components/admin-dashboard/job-postings/EditJobModal";
import ViewJobModal from "@/components/admin-dashboard/job-postings/ViewJobModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
import { Switch } from "@/components/ui/switch";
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
import { axiosInstance } from "@/lib/axios";
import { IJobPosting } from "@/types";
import { formatDate, formatSalary, notify } from "@/utils";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Eye,
  FileCheck2,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface JobApiMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  departments?: string[];
  activeCount?: number;
}

interface JobApiResponse {
  data: IJobPosting[];
  meta?: JobApiMeta;
}

type SortOption = "newest" | "oldest" | "title-asc" | "title-desc" | "deadline";

export function JobPostingsManagement() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialPage = Math.max(1, Number(searchParams?.get("page")) || 1);
  const initialLimit = Math.min(
    50,
    Math.max(1, Number(searchParams?.get("limit")) || 10),
  );
  const initialSearch = searchParams?.get("search") || "";
  const initialDepartment = searchParams?.get("department") || "all";
  const initialStatus =
    (searchParams?.get("status") as "all" | "active" | "inactive") || "all";
  const initialSort = (searchParams?.get("sort") as SortOption) || "newest";

  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [departmentFilter, setDepartmentFilter] = useState(initialDepartment);
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "inactive"
  >(initialStatus);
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
  }, [debouncedSearch, departmentFilter, statusFilter, sortBy]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (limit !== 10) params.set("limit", String(limit));
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (departmentFilter !== "all") params.set("department", departmentFilter);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (sortBy !== "newest") params.set("sort", sortBy);

    const qs = params.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", newUrl);
  }, [
    page,
    limit,
    debouncedSearch,
    departmentFilter,
    statusFilter,
    sortBy,
    pathname,
  ]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (departmentFilter !== "all") params.set("department", departmentFilter);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (sortBy !== "newest") params.set("sort", sortBy);
    return `/job-postings?${params.toString()}`;
  }, [page, limit, debouncedSearch, departmentFilter, statusFilter, sortBy]);

  const { data, isLoading, refetch } = useFetch<JobApiResponse>(queryString);

  const { mutate: deleteJob, isLoading: isDeleting } = useDelete(
    "/job-postings",
    {
      revalidateKey: queryString,
    },
  );

  const jobs: IJobPosting[] = useMemo(() => data?.data || [], [data]);
  const meta: JobApiMeta = data?.meta || {
    page,
    limit,
    total: jobs.length,
    totalPages: 1,
    departments: [],
    activeCount: jobs.filter((j) => j.isActive).length,
  };

  const departments = useMemo(() => {
    if (meta.departments && meta.departments.length > 0) {
      return meta.departments;
    }
    const set = new Set<string>();
    jobs.forEach((item) => {
      if (item.department) set.add(item.department);
    });
    return Array.from(set).sort();
  }, [meta.departments, jobs]);

  const hasActiveFilters =
    Boolean(debouncedSearch) ||
    departmentFilter !== "all" ||
    statusFilter !== "all" ||
    sortBy !== "newest";

  const handleClearFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setDepartmentFilter("all");
    setStatusFilter("all");
    setSortBy("newest");
    setPage(1);
  };

  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<IJobPosting | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [jobToEdit, setJobToEdit] = useState<IJobPosting | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<IJobPosting | null>(null);

  const handleViewJob = (item: IJobPosting) => {
    setSelectedJob(item);
    setIsDetailModalOpen(true);
  };

  const handleEditJob = (item: IJobPosting) => {
    setJobToEdit(item);
    setIsEditModalOpen(true);
  };

  const handleToggleStatus = useCallback(
    async (job: IJobPosting) => {
      setTogglingId(job._id);
      try {
        await axiosInstance.patch(`/job-postings/${job._id}/toggle-status`);
        notify.success(
          job.isActive
            ? `"${job.title}" closed`
            : `"${job.title}" is now active`,
        );
        await refetch();
      } catch (error: any) {
        notify.error(
          error?.message ||
            error?.response?.data?.message ||
            "Failed to toggle job status",
        );
      } finally {
        setTogglingId(null);
      }
    },
    [refetch],
  );

  const handleConfirmDelete = async () => {
    if (!jobToDelete) return;
    try {
      await deleteJob(jobToDelete._id);
      notify.success(`"${jobToDelete.title}" deleted successfully`);
      setJobToDelete(null);
      await refetch();
    } catch (error: any) {
      notify.error(
        error?.message ||
          error?.response?.data?.message ||
          "Failed to delete job posting",
      );
    }
  };

  const columns: ColumnDef<IJobPosting>[] = useMemo(
    () => [
      {
        accessorKey: "title",
        header: "Role",
        size: 320,
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="min-w-0">
              <p className="font-medium text-sm text-heading truncate">
                {item.title}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-subtle">
                <Badge
                  variant="secondary"
                  className="bg-brand/10 text-brand border-brand/20 text-[10px] px-1.5 py-0"
                >
                  {item.department}
                </Badge>
                <span>&middot;</span>
                <span>{item.employmentType}</span>
                <span>&middot;</span>
                <span>{item.workplaceType}</span>
              </div>
            </div>
          );
        },
      },
      {
        id: "location",
        header: "Location & Salary",
        size: 230,
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-body truncate">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-subtle" />
                <span className="truncate">{item.location}</span>
              </div>
              <p className="text-xs text-subtle tabular-nums truncate">
                {formatSalary(item.salaryRange)} &middot; {item.openings}{" "}
                {item.openings === 1 ? "opening" : "openings"}
              </p>
            </div>
          );
        },
      },
      {
        accessorKey: "applicationDeadline",
        header: "Deadline",
        size: 140,
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5 text-xs text-body tabular-nums">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-subtle" />
            <span>{formatDate(row.original.applicationDeadline)}</span>
          </div>
        ),
      },
      {
        accessorKey: "isActive",
        header: "Status",
        size: 140,
        cell: ({ row }) => {
          const item = row.original;
          const isToggling = togglingId === item._id;

          return (
            <div
              className="flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <Switch
                checked={item.isActive}
                disabled={isToggling}
                onCheckedChange={() => handleToggleStatus(item)}
              />
              <Badge
                variant="secondary"
                className={
                  item.isActive
                    ? "bg-success/10 text-success border-success/20 text-[11px]"
                    : "bg-surface text-subtle text-[11px]"
                }
              >
                {item.isActive ? "Active" : "Closed"}
              </Badge>
            </div>
          );
        },
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        size: 160,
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
                title="View Applications"
                onClick={() =>
                  router.push(
                    `/dashboard/job-postings/view-applications/${item._id}`,
                  )
                }
                className="h-8 w-8 rounded-lg text-subtle hover:text-brand hover:bg-brand/10 cursor-pointer"
              >
                <FileCheck2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="View Details"
                onClick={() => handleViewJob(item)}
                className="h-8 w-8 rounded-lg text-subtle hover:text-brand hover:bg-brand/10 cursor-pointer"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Edit Job"
                onClick={() => handleEditJob(item)}
                className="h-8 w-8 rounded-lg text-subtle hover:text-heading hover:bg-surface cursor-pointer"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Delete Job"
                onClick={() => setJobToDelete(item)}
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
    [isDeleting, togglingId, handleToggleStatus, router],
  );

  const table = useReactTable({
    data: jobs,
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
              <span>Careers &amp; Hiring</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
              Job Postings
            </h1>
            <p className="text-sm text-body">
              Create roles, toggle hiring status, and review candidate
              applications.
            </p>
          </div>

          <Button
            size="lg"
            className="w-full sm:w-auto rounded-full bg-brand hover:bg-brand-soft text-white px-5 gap-1.5 cursor-pointer"
            onClick={() => setIsCreateModalOpen(true)}
            disabled={isDeleting}
          >
            <Plus className="h-4 w-4" />
            Post New Job
          </Button>
        </div>

        {/* Summary Strip */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">Matching Jobs</p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {meta.total}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
                <Briefcase className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle tabular-nums">
              Showing {jobs.length} on page {meta.page} of {meta.totalPages}
            </p>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  Active Openings
                </p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {meta.activeCount ?? jobs.filter((j) => j.isActive).length}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-success/20 bg-success/10 text-success">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle">
              Currently accepting applications
            </p>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">Departments</p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {departments.length}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
                <Building2 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle">
              Hiring teams across studio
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
                placeholder="Search by title, department, or location"
                className="pl-9 h-10 rounded-xl border-line bg-surface text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select
                value={departmentFilter}
                onValueChange={setDepartmentFilter}
              >
                <SelectTrigger className="w-44 h-10 rounded-xl border-line bg-surface text-xs">
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={statusFilter}
                onValueChange={(v) =>
                  setStatusFilter(v as "all" | "active" | "inactive")
                }
              >
                <SelectTrigger className="w-36 h-10 rounded-xl border-line bg-surface text-xs">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Closed</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={sortBy}
                onValueChange={(v) => setSortBy(v as SortOption)}
              >
                <SelectTrigger className="w-44 h-10 rounded-xl border-line bg-surface text-xs">
                  <ArrowUpDown className="h-3.5 w-3.5 mr-1.5 text-subtle" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="deadline">Deadline (Soonest)</SelectItem>
                  <SelectItem value="title-asc">Title (A–Z)</SelectItem>
                  <SelectItem value="title-desc">Title (Z–A)</SelectItem>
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
                        onClick={() => handleViewJob(row.original)}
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
                            <Briefcase className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-base text-heading">
                              No job postings found
                            </h3>
                            <p className="text-xs text-subtle mt-1">
                              {debouncedSearch ||
                              departmentFilter !== "all" ||
                              statusFilter !== "all"
                                ? "Try adjusting your search or filter criteria."
                                : "Get started by creating your first job posting."}
                            </p>
                          </div>
                          {!debouncedSearch &&
                            departmentFilter === "all" &&
                            statusFilter === "all" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="mt-1 rounded-xl border-line cursor-pointer"
                                onClick={() => setIsCreateModalOpen(true)}
                                disabled={isDeleting}
                              >
                                Post New Job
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
          itemLabel="jobs"
        />
      </div>

      <DeleteJobModal
        job={jobToDelete}
        onClose={() => setJobToDelete(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      {isCreateModalOpen && (
        <CreateJobModal
          isModalOpen={isCreateModalOpen}
          setIsModalOpen={setIsCreateModalOpen}
          onSuccess={refetch}
        />
      )}

      {isDetailModalOpen && selectedJob && (
        <ViewJobModal
          isModalOpen={isDetailModalOpen}
          setIsModalOpen={setIsDetailModalOpen}
          selectedJob={selectedJob}
        />
      )}

      {isEditModalOpen && jobToEdit && (
        <EditJobModal
          isModalOpen={isEditModalOpen}
          setIsModalOpen={setIsEditModalOpen}
          jobData={jobToEdit}
          onSuccess={refetch}
        />
      )}
    </>
  );
}

export default JobPostingsManagement;

"use client";

import DeleteJobApplicationModal from "@/components/admin-dashboard/job-postings/DeleteJobApplicationModal";
import ViewJobApplicationModal from "@/components/admin-dashboard/job-postings/ViewJobApplicationModal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDelete } from "@/hooks/swr/useDelete";
import { useFetch } from "@/hooks/swr/useFetch";
import { IJobApplication, IJobPosting } from "@/types";
import { formatDate, getUserInitials, notify } from "@/utils";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowLeft,
  ArrowUpDown,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

interface JobApplicationApiMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  totalForJob?: number;
  withPortfolioCount?: number;
}

interface JobApplicationApiResponse {
  data: IJobApplication[];
  meta?: JobApplicationApiMeta;
}

type SortOption = "newest" | "oldest" | "name-asc" | "name-desc";

export function JobApplicationsManagement() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const id = params.id as string;

  const initialPage = Math.max(1, Number(searchParams?.get("page")) || 1);
  const initialLimit = Math.min(
    50,
    Math.max(1, Number(searchParams?.get("limit")) || 10),
  );
  const initialSearch = searchParams?.get("search") || "";
  const initialPortfolio =
    (searchParams?.get("portfolio") as
      | "all"
      | "with-portfolio"
      | "without-portfolio") || "all";
  const initialSort = (searchParams?.get("sort") as SortOption) || "newest";

  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [portfolioFilter, setPortfolioFilter] = useState<
    "all" | "with-portfolio" | "without-portfolio"
  >(initialPortfolio);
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
  }, [debouncedSearch, portfolioFilter, sortBy]);

  useEffect(() => {
    const qp = new URLSearchParams();
    if (page > 1) qp.set("page", String(page));
    if (limit !== 10) qp.set("limit", String(limit));
    if (debouncedSearch) qp.set("search", debouncedSearch);
    if (portfolioFilter !== "all") qp.set("portfolio", portfolioFilter);
    if (sortBy !== "newest") qp.set("sort", sortBy);

    const qs = qp.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", newUrl);
  }, [page, limit, debouncedSearch, portfolioFilter, sortBy, pathname]);

  const queryString = useMemo(() => {
    const qp = new URLSearchParams();
    qp.set("page", String(page));
    qp.set("limit", String(limit));
    if (debouncedSearch) qp.set("search", debouncedSearch);
    if (portfolioFilter !== "all") qp.set("portfolio", portfolioFilter);
    if (sortBy !== "newest") qp.set("sort", sortBy);
    return `/job-applications/job/${id}?${qp.toString()}`;
  }, [id, page, limit, debouncedSearch, portfolioFilter, sortBy]);

  const { data, isLoading, refetch } =
    useFetch<JobApplicationApiResponse>(queryString);
  const { data: jobData } = useFetch<{ data: IJobPosting }>(
    `/job-postings/${id}`,
  );

  const { mutate: deleteApplication, isLoading: isDeleting } = useDelete(
    "/job-applications",
    {
      revalidateKey: queryString,
    },
  );

  const jobApplications: IJobApplication[] = useMemo(
    () => data?.data || [],
    [data],
  );
  const job = jobApplications[0]?.jobId || jobData?.data;

  const meta: JobApplicationApiMeta = data?.meta || {
    page,
    limit,
    total: jobApplications.length,
    totalPages: 1,
    totalForJob: jobApplications.length,
    withPortfolioCount: jobApplications.filter((a) => Boolean(a.portfolioUrl))
      .length,
  };

  const hasActiveFilters =
    Boolean(debouncedSearch) ||
    portfolioFilter !== "all" ||
    sortBy !== "newest";

  const handleClearFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setPortfolioFilter("all");
    setSortBy("newest");
    setPage(1);
  };

  const [selectedApplication, setSelectedApplication] =
    useState<IJobApplication | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [applicationToDelete, setApplicationToDelete] =
    useState<IJobApplication | null>(null);

  const handleViewDetails = (application: IJobApplication) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!applicationToDelete) return;
    try {
      await deleteApplication(applicationToDelete._id);
      notify.success(
        `Application from "${applicationToDelete.fullName}" deleted`,
      );
      setApplicationToDelete(null);
      await refetch();
    } catch (error: any) {
      notify.error(
        error?.message ||
          error?.response?.data?.message ||
          "Failed to delete application",
      );
    }
  };

  const columns: ColumnDef<IJobApplication>[] = useMemo(
    () => [
      {
        accessorKey: "fullName",
        header: "Applicant",
        size: 260,
        cell: ({ row }) => (
          <div className="flex items-center gap-3 min-w-0">
            <Avatar className="h-9 w-9 border border-line shrink-0">
              <AvatarFallback className="bg-brand/10 text-brand text-xs font-semibold">
                {getUserInitials(row.original.fullName)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="font-medium text-sm text-heading truncate">
                {row.original.fullName}
              </div>
              <div className="text-xs text-subtle truncate flex items-center gap-1 mt-0.5">
                <Mail className="h-3 w-3 shrink-0" />
                <span className="truncate">{row.original.email}</span>
              </div>
              <div className="text-xs text-subtle truncate flex items-center gap-1 mt-0.5">
                <Phone className="h-3 w-3 shrink-0" />
                <span className="truncate">{row.original.phone}</span>
              </div>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "resume",
        header: "Resume",
        size: 130,
        cell: ({ row }) => (
          <Button
            variant="outline"
            size="sm"
            className="h-8 rounded-lg border-line text-xs gap-1.5 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              window.open(row.original.resume, "_blank", "noopener,noreferrer");
            }}
          >
            <ExternalLink className="h-3.5 w-3.5 text-brand" />
            <span>Resume</span>
          </Button>
        ),
      },
      {
        accessorKey: "portfolioUrl",
        header: "Portfolio",
        size: 130,
        cell: ({ row }) =>
          row.original.portfolioUrl ? (
            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-lg border-line text-xs gap-1.5 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                window.open(
                  row.original.portfolioUrl,
                  "_blank",
                  "noopener,noreferrer",
                );
              }}
            >
              <ExternalLink className="h-3.5 w-3.5 text-brand" />
              <span>Portfolio</span>
            </Button>
          ) : (
            <span className="text-xs text-subtle">Not provided</span>
          ),
      },
      {
        accessorKey: "coverLetter",
        header: "Cover Letter",
        size: 240,
        cell: ({ row }) => (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <p className="text-xs text-body line-clamp-2 cursor-help">
                  {row.original.coverLetter}
                </p>
              </TooltipTrigger>
              <TooltipContent className="max-w-md">
                <p>{row.original.coverLetter}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Applied On",
        size: 130,
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5 text-xs text-body tabular-nums">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-subtle" />
            <span>{formatDate(row.original.createdAt)}</span>
          </div>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        size: 100,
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
                onClick={() => handleViewDetails(item)}
                className="h-8 w-8 rounded-lg text-subtle hover:text-brand hover:bg-brand/10 cursor-pointer"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Delete Application"
                onClick={() => setApplicationToDelete(item)}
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
    data: jobApplications,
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
              <span>Candidate Submissions</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
              {job ? `Applications · ${job.title}` : "Job Applications"}
            </h1>
            <p className="text-sm text-body">
              {job
                ? `${job.department} · ${job.location} (${job.employmentType})`
                : "Review resumes, cover letters, and portfolio links from applicants."}
            </p>
          </div>

          <Button
            variant="outline"
            size="lg"
            onClick={() => router.push("/dashboard/job-postings")}
            className="w-full sm:w-auto rounded-full border-line px-5 gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Jobs
          </Button>
        </div>

        {/* Summary Strip */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  Matching Applications
                </p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {meta.total}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
                <FileText className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle tabular-nums">
              Showing {jobApplications.length} on page {meta.page} of{" "}
              {meta.totalPages}
            </p>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  Total Applicants
                </p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {meta.totalForJob ?? meta.total}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
                <Users className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle">
              All submissions for this role
            </p>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  With Portfolio
                </p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {meta.withPortfolioCount ??
                    jobApplications.filter((a) => Boolean(a.portfolioUrl))
                      .length}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hl/20 bg-hl/10 text-hl">
                <Globe className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle">
              Candidates sharing portfolio links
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
                placeholder="Search by applicant name, email, or phone"
                className="pl-9 h-10 rounded-xl border-line bg-surface text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select
                value={portfolioFilter}
                onValueChange={(v) =>
                  setPortfolioFilter(
                    v as "all" | "with-portfolio" | "without-portfolio",
                  )
                }
              >
                <SelectTrigger className="w-44 h-10 rounded-xl border-line bg-surface text-xs">
                  <SelectValue placeholder="All Applicants" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Applicants</SelectItem>
                  <SelectItem value="with-portfolio">With Portfolio</SelectItem>
                  <SelectItem value="without-portfolio">
                    Without Portfolio
                  </SelectItem>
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
                        onClick={() => handleViewDetails(row.original)}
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
                            <FileText className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-base text-heading">
                              No applications found
                            </h3>
                            <p className="text-xs text-subtle mt-1">
                              {hasActiveFilters
                                ? "Try adjusting your search or filter criteria."
                                : "No candidates have applied to this job posting yet."}
                            </p>
                          </div>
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
          itemLabel="applications"
        />
      </div>

      <DeleteJobApplicationModal
        application={applicationToDelete}
        onClose={() => setApplicationToDelete(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      {isModalOpen && selectedApplication && (
        <ViewJobApplicationModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          selectedApplication={selectedApplication}
        />
      )}
    </>
  );
}

export default JobApplicationsManagement;

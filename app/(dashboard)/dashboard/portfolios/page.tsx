"use client";

import CreatePortfolioModal from "@/components/admin-dashboard/modals/CreatePortfolioModal";
import EditPortfolioModal from "@/components/admin-dashboard/modals/EditPortfolioModal";
import ViewPortfolioModal from "@/components/admin-dashboard/modals/ViewPortfolioModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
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
import { useDelete } from "@/hooks/swr/useDelete";
import { useFetch } from "@/hooks/swr/useFetch";
import { axiosInstance } from "@/lib/axios";
import { IPortfolioItem } from "@/types";
import { formatDate, notify } from "@/utils";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Calendar,
  Copy,
  ExternalLink,
  Eye,
  FolderKanban,
  Globe,
  Layers,
  Loader2,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Star,
  StarOff,
  Trash2,
  X,
} from "lucide-react";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";

interface PortfolioApiMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  categories?: string[];
  featuredCount?: number;
}

interface PortfolioApiResponse {
  data: IPortfolioItem[];
  meta?: PortfolioApiMeta;
}

function getHostname(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

type SortOption = "newest" | "oldest" | "title-asc" | "title-desc";

function PortfolioPageContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialPage = Math.max(1, Number(searchParams?.get("page")) || 1);
  const initialLimit = Math.min(
    50,
    Math.max(5, Number(searchParams?.get("limit")) || 10),
  );
  const initialSearch = searchParams?.get("search") || "";
  const initialCategory = searchParams?.get("category") || "all";
  const initialFeatured =
    (searchParams?.get("featured") as "all" | "featured" | "non-featured") ||
    "all";
  const initialSort =
    (searchParams?.get("sort") as SortOption) || "newest";

  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [featuredFilter, setFeaturedFilter] = useState<
    "all" | "featured" | "non-featured"
  >(initialFeatured);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const isFirstSearchRun = useRef(true);

  useEffect(() => {
    if (isFirstSearchRun.current) {
      isFirstSearchRun.current = false;
      return;
    }
    const timer = setTimeout(() => {
      const next = searchInput.trim();
      setDebouncedSearch(next);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (limit !== 10) params.set("limit", String(limit));
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (categoryFilter !== "all") params.set("category", categoryFilter);
    if (featuredFilter !== "all") params.set("featured", featuredFilter);
    if (sortBy !== "newest") params.set("sort", sortBy);

    const qs = params.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", newUrl);
  }, [page, limit, debouncedSearch, categoryFilter, featuredFilter, sortBy, pathname]);

  const queryParams = useMemo(() => {
    const params: Record<string, string | number> = {
      page,
      limit,
      sort: sortBy,
    };
    if (debouncedSearch) params.search = debouncedSearch;
    if (categoryFilter !== "all") params.category = categoryFilter;
    if (featuredFilter !== "all") params.featured = featuredFilter;
    return params;
  }, [page, limit, sortBy, debouncedSearch, categoryFilter, featuredFilter]);

  const { data, isLoading, refetch } = useFetch<PortfolioApiResponse>(
    "/portfolios",
    { params: queryParams },
  );

  const { mutate: deletePortfolio, isLoading: isDeleting } = useDelete(
    "/portfolios",
    {
      revalidateKey: "/portfolios",
    },
  );

  const portfolioList: IPortfolioItem[] = data?.data || [];
  const meta: PortfolioApiMeta = data?.meta || {
    page,
    limit,
    total: portfolioList.length,
    totalPages: 1,
  };

  const categories = useMemo(() => {
    if (Array.isArray(meta.categories) && meta.categories.length > 0) {
      return meta.categories;
    }
    const set = new Set<string>();
    portfolioList.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set).sort();
  }, [meta.categories, portfolioList]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] =
    useState<IPortfolioItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [portfolioToEdit, setPortfolioToEdit] =
    useState<IPortfolioItem | null>(null);
  const [portfolioToDelete, setPortfolioToDelete] =
    useState<IPortfolioItem | null>(null);

  const handleViewPortfolio = (item: IPortfolioItem) => {
    setSelectedPortfolio(item);
    setIsDetailModalOpen(true);
  };

  const handleEditPortfolio = (item: IPortfolioItem) => {
    setPortfolioToEdit(item);
    setIsEditModalOpen(true);
  };

  const handleToggleFeatured = async (item: IPortfolioItem) => {
    if (togglingId) return;
    const nextFeatured = !item.featured;
    const currentFeaturedCount =
      meta.featuredCount ?? portfolioList.filter((p) => p.featured).length;

    if (nextFeatured && currentFeaturedCount >= 6) {
      notify.error(
        "Maximum 6 portfolios can be featured at a time. Remove one from featured first.",
      );
      return;
    }

    setTogglingId(item._id);
    try {
      await axiosInstance.patch(`/portfolios/${item._id}`, {
        featured: nextFeatured,
      });
      await refetch();
      notify.success(
        nextFeatured
          ? `"${item.title}" marked as featured.`
          : `"${item.title}" removed from featured.`,
      );
    } catch (error: any) {
      notify.error(
        error?.message || "Failed to update featured status.",
      );
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!portfolioToDelete) return;
    try {
      await deletePortfolio(portfolioToDelete._id);
      await refetch();
      notify.success("Portfolio item deleted successfully.");
      setPortfolioToDelete(null);
    } catch (error: any) {
      notify.error(
        error?.response?.data?.message || "Failed to delete portfolio item.",
      );
    }
  };

  const columns: ColumnDef<IPortfolioItem>[] = [
    {
      accessorKey: "title",
      header: "Portfolio Item",
      size: 360,
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex items-start gap-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-line bg-brand/10 flex items-center justify-center">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-base font-bold text-brand">
                  {item.title.charAt(0)}
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-sm text-heading truncate">
                  {item.title}
                </span>
                <Badge
                  variant="secondary"
                  className="bg-brand/10 text-hl-text border-brand/20 capitalize text-[11px] shrink-0"
                >
                  {item.category}
                </Badge>
                {item.featured && (
                  <Badge className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30 text-[11px] gap-1 shrink-0">
                    <Star className="h-3 w-3 fill-current" />
                    Featured
                  </Badge>
                )}
              </div>
              <p className="text-xs text-subtle line-clamp-2 whitespace-normal break-words mt-0.5">
                {item.description}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "url",
      header: "Live URL",
      size: 220,
      cell: ({ row }) => {
        const url = String(row.getValue("url") || "");
        return (
          <div className="min-w-0">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-hl-text hover:underline max-w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{getHostname(url)}</span>
              <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
            </a>
            <p className="text-xs text-subtle truncate mt-0.5">{url}</p>
          </div>
        );
      },
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      size: 150,
      cell: ({ row }) => (
        <div>
          <div className="flex items-center text-xs font-medium text-heading tabular-nums">
            <Calendar className="h-3.5 w-3.5 mr-1.5 text-subtle" />
            {formatDate(row.getValue("createdAt"))}
          </div>
          <p className="text-[11px] font-mono text-subtle mt-1">
            #{row.original._id.slice(-6)}
          </p>
        </div>
      ),
    },
    {
      id: "actions",
      header: () => <div className="text-right">Actions</div>,
      size: 160,
      cell: ({ row }) => {
        const item = row.original;
        const isToggling = togglingId === item._id;
        return (
          <div
            className="flex items-center justify-end gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="ghost"
              size="icon-sm"
              className="h-8 w-8 rounded-lg text-subtle hover:text-heading cursor-pointer"
              onClick={() => handleViewPortfolio(item)}
              disabled={isDeleting}
              title="View details"
              aria-label="View details"
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="h-8 w-8 rounded-lg text-subtle hover:text-brand cursor-pointer"
              onClick={() => handleEditPortfolio(item)}
              disabled={isDeleting}
              title="Edit item"
              aria-label="Edit item"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="h-8 w-8 rounded-lg text-subtle hover:text-danger hover:bg-danger/10 cursor-pointer"
              onClick={() => setPortfolioToDelete(item)}
              disabled={isDeleting}
              title="Delete item"
              aria-label="Delete item"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="h-8 w-8 rounded-lg text-subtle hover:text-heading cursor-pointer"
                  disabled={isDeleting || isToggling}
                  title="More options"
                  aria-label="More options"
                >
                  {isToggling ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <MoreVertical className="h-4 w-4" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="text-xs">
                  More Options
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => handleToggleFeatured(item)}
                  disabled={isToggling}
                >
                  {item.featured ? (
                    <>
                      <StarOff className="h-3.5 w-3.5 mr-2 text-amber-500" />
                      Remove Featured
                    </>
                  ) : (
                    <>
                      <Star className="h-3.5 w-3.5 mr-2 text-amber-500" />
                      Make Featured
                    </>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center cursor-pointer"
                  >
                    <ExternalLink className="h-3.5 w-3.5 mr-2" />
                    Open Live URL
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    navigator.clipboard.writeText(item.url);
                    notify.success("Project URL copied.");
                  }}
                >
                  <Copy className="h-3.5 w-3.5 mr-2" />
                  Copy URL
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data: portfolioList,
    columns,
    manualPagination: true,
    pageCount: meta.totalPages,
    state: {
      pagination: {
        pageIndex: page - 1,
        pageSize: limit,
      },
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
              <span className="h-2 w-2 rounded-full bg-brand" />
              <span>Content & Studio</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
              Portfolios
            </h1>
            <p className="text-sm text-body">
              Manage your portfolio projects and showcase your engineering work.
            </p>
          </div>
          <Button
            className="w-full sm:w-auto rounded-full bg-brand hover:bg-brand-soft text-white px-5 gap-1.5 cursor-pointer"
            onClick={() => setIsCreateModalOpen(true)}
            disabled={isDeleting}
          >
            <Plus className="h-4 w-4" />
            Add New Item
          </Button>
        </div>

        {/* Summary Strip */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  Matching Projects
                </p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {meta.total}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
                <FolderKanban className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle tabular-nums">
              Showing {portfolioList.length} on page {meta.page} of{" "}
              {meta.totalPages}
            </p>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  Featured Projects
                </p>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                    {meta.featuredCount ??
                      portfolioList.filter((p) => p.featured).length}
                  </span>
                  <span className="text-sm font-medium text-subtle tabular-nums">
                    / 6
                  </span>
                </div>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500">
                <Star className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-card-2">
                <div
                  className="h-full rounded-full bg-amber-500 transition-[width] duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        (((meta.featuredCount ??
                          portfolioList.filter((p) => p.featured).length) /
                          6) *
                          100),
                      ),
                    )}%`,
                  }}
                />
              </div>
              <span className="text-[11px] font-medium text-subtle whitespace-nowrap">
                Home showcase
              </span>
            </div>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">Categories</p>
                <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-heading tabular-nums">
                  {categories.length}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-brand/10 text-brand">
                <Layers className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-subtle">
              Active portfolio classifications
            </p>
          </Card>
        </div>

        {/* Filters & Toolbar */}
        <Card className="rounded-2xl border border-line bg-surface-card p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-subtle" />
              <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by title, category, or URL"
                className="pl-9 h-10 rounded-xl border-line bg-surface text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select
                value={categoryFilter}
                onValueChange={(v) => {
                  setCategoryFilter(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-44 h-10 rounded-xl border-line bg-surface text-xs">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={featuredFilter}
                onValueChange={(v) => {
                  setFeaturedFilter(v as "all" | "featured" | "non-featured");
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-40 h-10 rounded-xl border-line bg-surface text-xs">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="non-featured">Not Featured</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={sortBy}
                onValueChange={(v) => {
                  setSortBy(v as SortOption);
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-36 h-10 rounded-xl border-line bg-surface text-xs">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="oldest">Oldest</SelectItem>
                  <SelectItem value="title-asc">Title A–Z</SelectItem>
                  <SelectItem value="title-desc">Title Z–A</SelectItem>
                </SelectContent>
              </Select>

              {(searchInput ||
                categoryFilter !== "all" ||
                featuredFilter !== "all" ||
                sortBy !== "newest") && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchInput("");
                    setDebouncedSearch("");
                    setCategoryFilter("all");
                    setFeaturedFilter("all");
                    setSortBy("newest");
                    setPage(1);
                  }}
                  className="h-10 rounded-xl text-xs text-subtle hover:text-heading cursor-pointer"
                >
                  <X className="h-3.5 w-3.5 mr-1" />
                  Clear Filters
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
                        onClick={() => handleViewPortfolio(row.original)}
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
                            <FolderKanban className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-base text-heading">
                              No portfolio items found
                            </h3>
                            <p className="text-xs text-subtle mt-1">
                              {debouncedSearch ||
                              categoryFilter !== "all" ||
                              featuredFilter !== "all"
                                ? "Try adjusting your search or filter criteria."
                                : "Get started by adding your first portfolio item."}
                            </p>
                          </div>
                          {!debouncedSearch &&
                            categoryFilter === "all" &&
                            featuredFilter === "all" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="mt-1 rounded-xl border-line cursor-pointer"
                                onClick={() => setIsCreateModalOpen(true)}
                                disabled={isDeleting}
                              >
                                Add Portfolio Item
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
          itemLabel="portfolios"
        />
      </div>

      {/* Delete Confirmation Modal */}
      {portfolioToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <Card className="w-full max-w-md rounded-2xl border border-line bg-surface-card p-6 shadow-xl">
            <h3 className="font-heading text-lg font-bold text-heading">
              Delete &ldquo;{portfolioToDelete.title}&rdquo;?
            </h3>
            <p className="text-xs text-body mt-2">
              This permanently deletes the portfolio item. This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-2 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setPortfolioToDelete(null)}
                disabled={isDeleting}
                className="rounded-xl border-line cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="rounded-xl bg-danger hover:bg-danger/90 text-white cursor-pointer"
              >
                {isDeleting && (
                  <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                )}
                Delete Item
              </Button>
            </div>
          </Card>
        </div>
      )}

      {isCreateModalOpen && (
        <CreatePortfolioModal
          isModalOpen={isCreateModalOpen}
          setIsModalOpen={setIsCreateModalOpen}
          onSuccess={refetch}
        />
      )}

      {isDetailModalOpen && selectedPortfolio && (
        <ViewPortfolioModal
          isModalOpen={isDetailModalOpen}
          setIsModalOpen={setIsDetailModalOpen}
          selectedPortfolio={selectedPortfolio}
        />
      )}

      {isEditModalOpen && portfolioToEdit && (
        <EditPortfolioModal
          isModalOpen={isEditModalOpen}
          setIsModalOpen={setIsEditModalOpen}
          portfolioData={portfolioToEdit}
          onSuccess={refetch}
        />
      )}
    </>
  );
}

export default function AdminPortfolioPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      }
    >
      <PortfolioPageContent />
    </Suspense>
  );
}

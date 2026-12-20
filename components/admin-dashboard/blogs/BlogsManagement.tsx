"use client";

import CreateBlogModal from "@/components/admin-dashboard/blogs/CreateBlogModal";
import DeleteBlogModal from "@/components/admin-dashboard/blogs/DeleteBlogModal";
import EditBlogModal from "@/components/admin-dashboard/blogs/EditBlogModal";
import ViewBlogModal from "@/components/admin-dashboard/blogs/ViewBlogModal";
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
import { IBlog } from "@/types";
import { formatDate, notify } from "@/utils";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  Calendar,
  Clock,
  Eye,
  FileText,
  ImageIcon,
  Layers,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

interface BlogApiMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  categories?: string[];
}

interface BlogApiResponse {
  data: IBlog[];
  meta?: BlogApiMeta;
}

type SortOption = "newest" | "oldest" | "title-asc" | "title-desc";

export function BlogsManagement() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialPage = Math.max(1, Number(searchParams?.get("page")) || 1);
  const initialLimit = Math.min(
    50,
    Math.max(1, Number(searchParams?.get("limit")) || 10),
  );
  const initialSearch = searchParams?.get("search") || "";
  const initialCategory = searchParams?.get("category") || "all";
  const initialSort = (searchParams?.get("sort") as SortOption) || "newest";

  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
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
  }, [debouncedSearch, categoryFilter, sortBy]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (limit !== 10) params.set("limit", String(limit));
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (categoryFilter !== "all") params.set("category", categoryFilter);
    if (sortBy !== "newest") params.set("sort", sortBy);

    const qs = params.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    window.history.replaceState(null, "", newUrl);
  }, [page, limit, debouncedSearch, categoryFilter, sortBy, pathname]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (categoryFilter !== "all") params.set("category", categoryFilter);
    if (sortBy !== "newest") params.set("sort", sortBy);
    return `/blogs?${params.toString()}`;
  }, [page, limit, debouncedSearch, categoryFilter, sortBy]);

  const { data, isLoading, refetch } = useFetch<BlogApiResponse>(queryString);

  const { mutate: deleteBlog, isLoading: isDeleting } = useDelete("/blogs", {
    revalidateKey: queryString,
  });

  const blogs: IBlog[] = useMemo(() => data?.data || [], [data]);
  const meta: BlogApiMeta = data?.meta || {
    page,
    limit,
    total: blogs.length,
    totalPages: 1,
    categories: [],
  };

  const categories = useMemo(() => {
    if (meta.categories && meta.categories.length > 0) {
      return meta.categories;
    }
    const set = new Set<string>();
    blogs.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set).sort();
  }, [meta.categories, blogs]);

  const hasActiveFilters =
    Boolean(debouncedSearch) || categoryFilter !== "all" || sortBy !== "newest";

  const handleClearFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setCategoryFilter("all");
    setSortBy("newest");
    setPage(1);
  };

  const [selectedBlog, setSelectedBlog] = useState<IBlog | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [blogToEdit, setBlogToEdit] = useState<IBlog | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState<IBlog | null>(null);

  const handleViewBlog = (item: IBlog) => {
    setSelectedBlog(item);
    setIsDetailModalOpen(true);
  };

  const handleEditBlog = (item: IBlog) => {
    setBlogToEdit(item);
    setIsEditModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!blogToDelete) return;
    try {
      await deleteBlog(blogToDelete._id);
      notify.success(`"${blogToDelete.title}" deleted successfully`);
      setBlogToDelete(null);
      await refetch();
    } catch (error: any) {
      const message =
        error?.message ||
        error?.response?.data?.message ||
        "Failed to delete blog post";
      notify.error(message);
    }
  };

  const columns: ColumnDef<IBlog>[] = useMemo(
    () => [
      {
        accessorKey: "title",
        header: "Post",
        size: 380,
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="flex items-center gap-3 min-w-0">
              {item.image ? (
                <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-xl border border-line bg-surface">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
              ) : (
                <div className="flex h-11 w-14 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-subtle">
                  <ImageIcon className="h-4 w-4" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm text-heading truncate">
                  {item.title}
                </p>
                <p className="text-xs text-subtle truncate mt-0.5">
                  {item.excerpt}
                </p>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "category",
        header: "Category",
        size: 130,
        cell: ({ row }) => (
          <Badge
            variant="secondary"
            className="bg-brand/10 text-brand border-brand/20 font-medium text-[11px]"
          >
            {row.original.category}
          </Badge>
        ),
      },
      {
        accessorKey: "author",
        header: "Author",
        size: 150,
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5 text-xs text-body min-w-0">
            <User className="h-3.5 w-3.5 shrink-0 text-subtle" />
            <span className="truncate">{row.original.author}</span>
          </div>
        ),
      },
      {
        accessorKey: "date",
        header: "Published",
        size: 150,
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs text-body tabular-nums">
                <Calendar className="h-3 w-3 text-subtle" />
                <span>{formatDate(item.date)}</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-subtle">
                <Clock className="h-2.5 w-2.5" />
                <span>{item.readTime}</span>
              </div>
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
                onClick={() => handleViewBlog(item)}
                className="h-8 w-8 rounded-lg text-subtle hover:text-brand hover:bg-brand/10 cursor-pointer"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Edit Post"
                onClick={() => handleEditBlog(item)}
                className="h-8 w-8 rounded-lg text-subtle hover:text-heading hover:bg-surface cursor-pointer"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                title="Delete Post"
                onClick={() => setBlogToDelete(item)}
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
    data: blogs,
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
              <span>Content Management</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
              Blog Posts
            </h1>
            <p className="text-sm text-body">
              Write, edit, and manage articles published on your website.
            </p>
          </div>

          <Button
            size="lg"
            className="w-full sm:w-auto rounded-full bg-brand hover:bg-brand-soft text-white px-5 gap-1.5 cursor-pointer"
            onClick={() => setIsCreateModalOpen(true)}
            disabled={isDeleting}
          >
            <Plus className="h-4 w-4" />
            Add New Post
          </Button>
        </div>

        {/* Summary Strip */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="rounded-2xl border border-line bg-surface-card p-5 gap-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-subtle">
                  Matching Posts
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
              Showing {blogs.length} on page {meta.page} of {meta.totalPages}
            </p>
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
              Active blog classifications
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
                placeholder="Search by title, excerpt, author, or category"
                className="pl-9 h-10 rounded-xl border-line bg-surface text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-40 h-10 rounded-xl border-line bg-surface text-xs">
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
                        onClick={() => handleViewBlog(row.original)}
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
                              No blog posts found
                            </h3>
                            <p className="text-xs text-subtle mt-1">
                              {debouncedSearch || categoryFilter !== "all"
                                ? "Try adjusting your search or filter criteria."
                                : "Get started by creating your first blog post."}
                            </p>
                          </div>
                          {!debouncedSearch && categoryFilter === "all" && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="mt-1 rounded-xl border-line cursor-pointer"
                              onClick={() => setIsCreateModalOpen(true)}
                              disabled={isDeleting}
                            >
                              Add Blog Post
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
          itemLabel="posts"
        />
      </div>

      <DeleteBlogModal
        blog={blogToDelete}
        onClose={() => setBlogToDelete(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      {isCreateModalOpen && (
        <CreateBlogModal
          isModalOpen={isCreateModalOpen}
          setIsModalOpen={setIsCreateModalOpen}
          onSuccess={refetch}
        />
      )}

      {isDetailModalOpen && selectedBlog && (
        <ViewBlogModal
          isModalOpen={isDetailModalOpen}
          setIsModalOpen={setIsDetailModalOpen}
          selectedBlog={selectedBlog}
        />
      )}

      {isEditModalOpen && blogToEdit && (
        <EditBlogModal
          isModalOpen={isEditModalOpen}
          setIsModalOpen={setIsEditModalOpen}
          blogData={blogToEdit}
          onSuccess={refetch}
        />
      )}
    </>
  );
}

export default BlogsManagement;

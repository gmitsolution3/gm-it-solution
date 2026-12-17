"use client";

import { useState } from "react";
import { useFetch } from "@/hooks/swr/useFetch";
import { useDelete } from "@/hooks/swr/useDelete";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Eye,
  MoreHorizontal,
  Calendar,
  MapPin,
  Briefcase,
  DollarSign,
  Users,
} from "lucide-react";
import Swal from "sweetalert2";
import TableLoader from "@/components/admin-dashboard/loaders/TableLoader";
import { formatDate, formatSalary } from "@/utils";
import { IJobPosting } from "@/types";
import ViewJobModal from "@/components/admin-dashboard/modals/ViewJobModal";
import CreateJobModal from "@/components/admin-dashboard/modals/CreateJobModal";
import EditJobModal from "@/components/admin-dashboard/modals/EditJobModal";
import { axiosInstance } from "@/lib/axios";
import { useRouter } from "next/navigation";

export default function AdminCareersPage() {
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const { data, isLoading, refetch } = useFetch<{ data: IJobPosting[] }>(
    "/job-postings"
  );

  const { mutate: deleteJob, isLoading: isDeleting } = useDelete(
    "/job-postings",
    {
      revalidateKey: "/job-postings",
    }
  );

  const jobs: IJobPosting[] = data?.data || [];

  const [selectedJob, setSelectedJob] = useState<IJobPosting | null>(
    null,
  );
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [jobToEdit, setJobToEdit] = useState<IJobPosting | null>(
    null,
  );
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const router = useRouter();

  const handleViewJob = (item: IJobPosting) => {
    setSelectedJob(item);
    setIsDetailModalOpen(true);
  };

  const handleEditJob = (item: IJobPosting) => {
    setJobToEdit(item);
    setIsEditModalOpen(true);
  };

  const handleToggleStatus = async (job: IJobPosting) => {
    setTogglingId(job._id);

    try {
      await axiosInstance.patch(
        `/job-postings/${job._id}/toggle-status`,
      );

      refetch(); // refresh table data
    } catch (error) {
      console.error("Failed to toggle status", error);
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = (id: string, title: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: `You won't be able to revert deleting "${title}"!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#232156",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          Swal.fire({
            title: "Deleting...",
            text: "Please wait",
            allowOutsideClick: false,
            showConfirmButton: false,
            willOpen: () => {
              Swal.showLoading();
            },
          });

          await deleteJob(id);

          Swal.fire({
            title: "Deleted!",
            text: "Job posting has been deleted successfully.",
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
          });
        } catch (error: any) {
          Swal.fire({
            title: "Error",
            text:
              error.response?.data?.message ||
              "Failed to delete job posting",
            icon: "error",
          });
        }
      }
    });
  };

  // Define table columns
  const columns: ColumnDef<IJobPosting>[] = [
    {
      accessorKey: "title",
      header: "Job Title",
      size: 300,
      cell: ({ row }) => (
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="font-semibold truncate">
              {row.getValue("title")}
            </div>
            {!row.original.isActive && (
              <Badge variant="destructive" className="text-xs">
                Inactive
              </Badge>
            )}
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            {row.original.department}
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {row.original.location}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="h-3 w-3" />
              {row.original.employmentType}
            </span>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "salaryRange",
      header: "Salary",
      size: 150,
      cell: ({ row }) => (
        <div>
          <div className="flex items-center gap-1 text-sm font-medium">
            <DollarSign className="h-3 w-3 text-muted-foreground" />
            {formatSalary(row.original.salaryRange)}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {row.original.experienceRequired}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "openings",
      header: "Openings",
      size: 100,
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Users className="h-3 w-3 text-muted-foreground" />
          <span>{row.original.openings}</span>
        </div>
      ),
    },
    {
      accessorKey: "applicationDeadline",
      header: "Deadline",
      size: 150,
      cell: ({ row }) => {
        const deadline = new Date(
          row.getValue("applicationDeadline"),
        );
        const isExpired = deadline < new Date();
        return (
          <div>
            <div className="flex items-center text-sm">
              <Calendar className="h-3 w-3 mr-1 text-muted-foreground" />
              <span className={isExpired ? "text-destructive" : ""}>
                {formatDate(row.getValue("applicationDeadline"))}
              </span>
            </div>
            {isExpired && (
              <Badge variant="destructive" className="text-xs mt-1">
                Expired
              </Badge>
            )}
          </div>
        );
      },
    },
    {
      id: "actions",
      header: "",
      size: 200,
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:text-white"
            onClick={() => handleViewJob(row.original)}
            disabled={isDeleting}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Switch
              id={row.original._id}
              checked={row.original.isActive}
              disabled={togglingId === row.original._id}
              onCheckedChange={() => handleToggleStatus(row.original)}
            />
            <span className="text-sm">
              {row.original.isActive ? "Active" : "Inactive"}
            </span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:text-white"
                disabled={isDeleting}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onSelect={() =>
                  router.push(
                    `/dashboard/job-postings/view-applications/${row.original._id}`,
                  )
                }
                className="hover:text-white!"
                disabled={isDeleting}
              >
                View Applications
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => handleEditJob(row.original)}
                className="hover:text-white!"
                disabled={isDeleting}
              >
                Edit item
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  handleDelete(row.original._id, row.original.title)
                }
                className="text-destructive hover:text-white!"
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: jobs,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) {
    return <TableLoader />;
  }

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
              Job Postings
            </h1>
            <p className="text-sm text-body">
              Manage your career opportunities and job listings
            </p>
          </div>
          <Button
            className="w-full sm:w-auto rounded-full bg-brand hover:bg-brand-soft text-white px-5 cursor-pointer"
            onClick={() => setIsCreateModalOpen(true)}
            disabled={isDeleting}
          >
            Add New Job
          </Button>
        </div>

        {/* Table */}
        <Card className="overflow-hidden rounded-2xl border border-line bg-surface-card p-0">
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
                      data-state={row.getIsSelected() && "selected"}
                      className="hover:bg-muted/50 transition-colors group border-b last:border-0"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          style={{ width: cell.column.getSize() }}
                          className="px-6 py-5"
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
                          <span className="text-2xl">💼</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">
                            No job postings found
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            Get started by adding your first job
                            posting
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          className="mt-2"
                          onClick={() => setIsCreateModalOpen(true)}
                          disabled={isDeleting}
                        >
                          Add Job Posting
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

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
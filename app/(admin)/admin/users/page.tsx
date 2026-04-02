import { UserPlus } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getUsers } from "@/app/actions/admin/users";
import { UserCreateDialog } from "@/components/admin/user-create-dialog";
import { UsersDataTable } from "@/components/admin/users-data-table";
import { DataTableSkeleton } from "@/components/data-table/data-table-skeleton";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "User Management | Admin",
  description: "Manage users and their permissions",
};

interface PageProps {
  searchParams: Promise<{
    page?: string;
    pageSize?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    role?: string;
    status?: string;
  }>;
}

async function UsersContent({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = params.page ? Number.parseInt(params.page, 10) : 1;
  const pageSize = params.pageSize ? Number.parseInt(params.pageSize, 10) : 10;
  const search = params.search;
  const sortBy = params.sortBy;
  const sortOrder = params.sortOrder;
  const role = params.role;
  const status = params.status;

  const result = await getUsers({
    page,
    pageSize,
    search,
    sortBy,
    sortOrder,
    role,
    status,
  });

  if (!(result.success && result.data)) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="text-center">
          <p className="text-destructive">
            {result.error || "Failed to load users"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <UsersDataTable
      data={result.data.users}
      pageCount={result.data.pageCount}
      total={result.data.total}
    />
  );
}

export default function UsersPage(props: PageProps) {
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-bold text-3xl tracking-tight">
              User Management
            </h1>
            <p className="mt-1 text-muted-foreground">
              Manage user accounts and permissions
            </p>
          </div>
          <UserCreateDialog>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add User
            </Button>
          </UserCreateDialog>
        </div>

        <Suspense
          fallback={
            <DataTableSkeleton
              cellRenderer={(colIndex) => {
                if (colIndex === 0) {
                  return (
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-8 w-8 flex-shrink-0 rounded-full" />
                      <div className="flex flex-col gap-2">
                        <Skeleton className="h-4 w-[150px]" />
                        <Skeleton className="h-3 w-[200px]" />
                      </div>
                    </div>
                  );
                }
                return <Skeleton className="h-4 w-full" />;
              }}
              columnCount={9}
              filterCount={2}
              rowCount={4}
              withPagination={true}
              withViewOptions={true}
            />
          }
        >
          <UsersContent searchParams={props.searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

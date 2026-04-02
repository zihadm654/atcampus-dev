import { ArrowUpRightIcon, ShieldCheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function AdminEmptyState() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ShieldCheckIcon />
        </EmptyMedia>
        <EmptyTitle>Admin Panel</EmptyTitle>
        <EmptyDescription>
          Manage users, configure system settings, and oversee platform
          operations. Use the sidebar to navigate to different admin sections.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button asChild>
            <a href="/#">Manage Users</a>
          </Button>
          <Button asChild variant="outline">
            <a href="/#">System Settings</a>
          </Button>
        </div>
      </EmptyContent>
      <Button
        asChild
        className="text-muted-foreground"
        size="sm"
        variant="link"
      >
        <a href="/#">
          Admin Documentation <ArrowUpRightIcon className="ml-1 h-4 w-4" />
        </a>
      </Button>
    </Empty>
  );
}

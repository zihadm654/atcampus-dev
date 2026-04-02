import { redirect } from "next/navigation";
import { getCurrentUser } from "@/app/actions/user";
import { getCurrentWorkspace } from "@/app/actions/workspace-settings";
import { SettingsContent } from "@/components/settings/settings-content";
import { SettingsNavigation } from "@/components/settings/settings-navigation";

export default async function DashboardSettingsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/");
  }

  // Get user's workspace and their role
  const workspaceResult = await getCurrentWorkspace();
  const workspace =
    workspaceResult.success && workspaceResult.data
      ? workspaceResult.data
      : null;

  // Check if user is admin (OWNER or ADMIN) OR platform admin
  const isWorkspaceAdmin =
    workspace !== null &&
    (workspace.memberRole === "OWNER" || workspace.memberRole === "ADMIN");
  const isPlatformAdmin = user.role === "admin";
  const isAdmin = isWorkspaceAdmin || isPlatformAdmin;

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="font-bold text-3xl tracking-tight">Settings</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your account and workspace preferences
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Sidebar Navigation */}
          <SettingsNavigation isAdmin={isAdmin} />

          {/* Content Area - Conditional Rendering based on URL */}
          <SettingsContent
            isAdmin={isAdmin}
            user={{
              id: user.id,
              name: user.name,
              email: user.email,
              phone: user.phone,
              image: user.image,
            }}
            workspace={workspace}
          />
        </div>
      </div>
    </div>
  );
}

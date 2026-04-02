import { redirect } from "next/navigation";
import { getImpersonationStatus } from "@/app/actions/admin/impersonate";
import { getCurrentUser } from "@/app/actions/user";
import { AdminSidebar } from "@/components/admin-sidebar";
import { ImpersonationBanner } from "@/components/impersonation-banner";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { toSidebarUser } from "@/types/user";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentUser = await getCurrentUser();

  // Protect admin routes - redirect if not admin
  if (currentUser?.role !== "admin") {
    redirect("/dashboard");
  }

  const user = toSidebarUser(currentUser);

  // Check impersonation status
  const impersonationResult = await getImpersonationStatus();
  const impersonationStatus = impersonationResult.success
    ? impersonationResult.data
    : { isImpersonating: false };

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AdminSidebar user={user} variant="inset" />
      <SidebarInset>
        {impersonationStatus && (
          <ImpersonationBanner impersonationStatus={impersonationStatus} />
        )}
        <SiteHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}

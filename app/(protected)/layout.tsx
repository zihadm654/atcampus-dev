import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { FooterSection } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";
import { menubar } from "@/config/dashboard";
import { getCurrentUser } from "../actions/user";

interface ProtectedLayoutProps {
  children: React.ReactNode;
}

export const dynamic = "force-dynamic";

export default async function Dashboard({ children }: ProtectedLayoutProps) {
  const user = await getCurrentUser();

  if (!user) {
    // Redirect to login, preserving the current path as the destination
    // const loginUrl = new URL("/login", process.env.NEXT_PUBLIC_APP_URL);
    // In server components, we can't access the current path directly
    // The middleware should handle this redirect with the 'from' parameter
    redirect("/sign-in");
  }

  // Server-side role and status validation
  // This is more reliable and performant than API calls
  if (
    (user.role === "organization" || user.role === "institution") &&
    user.status !== "ACTIVE"
  ) {
    if (user.status === "SUSPENDED") {
      redirect("/pending-approval");
    } else if (user.status === "DELETED") {
      redirect("/rejected-account");
    }
  }

  // Filter navigation based on user role
  const filteredLinks = menubar.map((section) => ({
    ...section,
    items: section.items.filter(
      ({ authorizeOnly }) => !authorizeOnly || authorizeOnly === user?.role
    ),
  }));

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container relative mx-auto flex w-full grow gap-5 p-3 pt-32 max-md:gap-2 max-md:p-2 lg:pt-20">
        <DashboardSidebar links={filteredLinks} />
        {children}
      </main>
      <FooterSection />
    </div>
  );
}

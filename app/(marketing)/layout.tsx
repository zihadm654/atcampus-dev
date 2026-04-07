import TrendsSidebar from "@/components/feed/TrendsSidebar";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { FooterSection } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";
import { menubar } from "@/config/dashboard";
import { getCurrentUser } from "../actions/user";

export const dynamic = "force-dynamic";

export default async function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  const filteredLinks = menubar.map((section) => ({
    ...section,
    items: section.items.filter(
      ({ authorizeOnly }) => !authorizeOnly || authorizeOnly === user?.role
    ),
  }));
  return (
    <section className="flex min-h-screen flex-col">
      <Header />
      <main className="container relative mx-auto flex w-full grow gap-4 bg-background p-2 pt-32 lg:gap-14 lg:pt-20">
        <DashboardSidebar links={filteredLinks} />
        {children}
        <TrendsSidebar />
      </main>
      <FooterSection />
    </section>
  );
}

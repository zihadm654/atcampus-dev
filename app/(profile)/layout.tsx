import { FooterSection } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default async function MarketingLayout({
  children,
}: MarketingLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="relative mx-auto flex w-full max-w-5xl grow gap-5 p-5 pt-14 max-md:gap-2 max-md:p-2">
        {children}
      </div>
      <FooterSection />
    </div>
  );
}

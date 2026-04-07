"use client";
import {
  BookOpen,
  Cpu,
  Croissant,
  Gem,
  Notebook,
  Shield,
  ShoppingBag,
  Smartphone,
  Sparkles,
  SquareActivity,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { marketingConfig } from "@/config/marketing";
import { useSession } from "@/lib/auth-client";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import NotificationsButton from "../feed/NotificationsButton";
import SearchField from "../feed/SearchField";
import { UserAccountNav } from "../layout/user-account-nav";
import { Icons } from "../shared/icons";
import { Skeleton } from "../ui/skeleton";

interface FeatureLink {
  description?: string;
  href: string;
  icon: React.ReactElement;
  name: string;
}

interface MobileLink {
  groupName?: string;
  href?: string;
  links?: FeatureLink[];
  name?: string;
}

const features: FeatureLink[] = [
  {
    href: "#ux",
    name: "AI",
    description: "Generate Insights and Recommendations",
    icon: <Sparkles className="fill-green-500/15 stroke-foreground" />,
  },
  {
    href: "#performance",
    name: "Performance",
    description: "Lightning-fast load times",
    icon: <SquareActivity className="fill-indigo-500/15 stroke-foreground" />,
  },
  {
    href: "#security",
    name: "Security",
    description: "Keep your data safe and secure",
    icon: <Shield className="fill-blue-500/15 stroke-foreground" />,
  },
];

const useCases: FeatureLink[] = [
  {
    href: "#ux",
    name: "Marketplace",
    description: "Find and buy AI tools",
    icon: <ShoppingBag className="fill-emerald-500/25 stroke-foreground" />,
  },
  {
    href: "#security",
    name: "API Integration",
    description: "Integrate AI tools into your app",
    icon: <Cpu className="fill-blue-500/15 stroke-foreground" />,
  },
  {
    href: "#support",
    name: "Partnerships",
    description: "Get help when you need it",
    icon: <Gem className="fill-pink-500/15 stroke-foreground" />,
  },
  {
    href: "#mobile",
    name: "Mobile App",
    description: "Get help when you need it",
    icon: <Smartphone className="fill-zinc-500/15 stroke-foreground" />,
  },
];

const contentLinks: FeatureLink[] = [
  {
    name: "Announcements",
    href: "#link",
    icon: <BookOpen className="fill-purple-500/15 stroke-foreground" />,
  },
  {
    name: "Resources",
    href: "#link",
    icon: <Croissant className="fill-red-500/15 stroke-foreground" />,
  },
  {
    name: "Blog",
    href: "#link",
    icon: <Notebook className="fill-zinc-500/15 stroke-foreground" />,
  },
];

const mobileLinks: MobileLink[] = [
  {
    groupName: "Product",
    links: features,
  },
  {
    groupName: "Solutions",
    links: [...useCases, ...contentLinks],
  },
  { name: "Help", href: "/help" },
  { name: "Blog", href: "/blog" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { data: session, isPending } = useSession();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      {...(isScrolled && { "data-scrolled": true })}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 z-50 border-foregroud/5 transition-all duration-300",
          "in-data-scrolled:border-b in-data-scrolled:bg-background/75 in-data-scrolled:backdrop-blur"
        )}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative flex flex-wrap items-center justify-between lg:py-3">
            <div className="flex items-center justify-between gap-8 max-lg:h-14 max-lg:border-foreground/5">
              <Link
                aria-label="home"
                className="flex items-center space-x-2"
                href="/"
              >
                <Image
                  alt="logo"
                  className=""
                  height={50}
                  priority
                  src="/_static/logo1.png"
                  width={50}
                />
                <span className="flex h-5 items-center font-semibold text-foreground">
                  {siteConfig.name}
                </span>
              </Link>
              <SearchField />
            </div>

            <NavMenu />
            <div className="flex items-center justify-end space-x-2">
              {isPending ? (
                <Skeleton className="hidden h-9 w-28 rounded-full lg:flex" />
              ) : session?.user ? (
                <>
                  <NotificationsButton initialState={{ unreadCount: 0 }} />
                  <UserAccountNav />
                </>
              ) : (
                <div className="mb-6 in-data-[state=active]:flex hidden w-full flex-wrap items-center justify-end space-y-8 max-lg:in-data-[state=active]:mt-6 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent">
                  <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                    <Button size="sm" variant="outline">
                      <Link href="/sign-in">
                        <span>Login</span>
                      </Link>
                    </Button>
                    <Button size="sm">
                      <Link href="/sign-up">
                        <span>Get Started</span>
                      </Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

// const MobileMenu = ({ closeMenu }: { closeMenu: () => void }) => {
//   return (
//     <nav className="w-full [--color-muted:--alpha(var(--color-foreground)/5%)]">
//       <Accordion
//         type="single"
//         collapsible
//         className="**:hover:no-underline -mx-4 mt-0.5 space-y-0.5"
//       >
//         {mobileLinks.map((link, index) => {
//           if (link.groupName && link.links) {
//             return (
//               <AccordionItem
//                 key={link.href}
//                 value={link.groupName}
//                 className="group relative border-b-0"
//               >
//                 <AccordionTrigger className="**:font-normal! data-[state=open]:bg-muted flex items-center justify-between px-4 py-3 text-lg">
//                   {link.groupName}
//                 </AccordionTrigger>
//                 <AccordionContent className="pb-5">
//                   <ul>
//                     {link.links.map((feature) => (
//                       <li key={feature.href}>
//                         <Link
//                           href={feature.href}
//                           onClick={closeMenu}
//                           className="grid grid-cols-[auto_1fr] items-center gap-2.5 px-4 py-2"
//                         >
//                           <div
//                             aria-hidden
//                             className="flex items-center justify-center *:size-4"
//                           >
//                             {feature.icon}
//                           </div>
//                           <div className="text-base">{feature.name}</div>
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </AccordionContent>
//               </AccordionItem>
//             );
//           }
//           return null;
//         })}
//       </Accordion>
//       {mobileLinks.map((link) => {
//         if (link.name && link.href) {
//           return (
//             <Link
//               key={link.href}
//               href={link.href}
//               onClick={closeMenu}
//               className="group relative block py-4 text-lg"
//             >
//               {link.name}
//             </Link>
//           );
//         }
//         return null;
//       })}
//     </nav>
//   );
// };

const NavMenu = () => {
  const path = usePathname();
  const links = marketingConfig.mainNav;
  return (
    <NavigationMenu className="[--color-muted:color-mix(in_oklch,var(--color-foreground)_5%,transparent)] [--viewport-outer-px:2rem] **:data-[slot=navigation-menu-viewport]:top-4 **:data-[slot=navigation-menu-viewport]:rounded-2xl **:data-[slot=navigation-menu-viewport]:bg-[color-mix(in_oklch,var(--color-muted)_25%,var(--color-background))] **:data-[slot=navigation-menu-viewport]:shadow-lg max-md:order-3 max-md:col-span-2">
      <NavigationMenuList className="gap-3">
        {links?.map((link) => {
          const Icon = Icons[link.icon || "arrowRight"];
          return (
            <NavigationMenuItem key={link.href} value={link.href}>
              <NavigationMenuLink
                className={cn(
                  "flex items-center gap-3 rounded-md p-1.5 font-medium text-sm hover:bg-muted",
                  navigationMenuTriggerStyle(),
                  path === link.href
                    ? "border border-blue-700 text-blue-700"
                    : "text-muted-foreground hover:text-accent-foreground",
                  link.disabled &&
                    "cursor-not-allowed opacity-80 hover:bg-transparent hover:text-muted-foreground"
                )}
                href={link?.disabled ? "#" : link?.href}
                key={`link-${link.title}`}
              >
                <Icon className="size-7" />
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
};

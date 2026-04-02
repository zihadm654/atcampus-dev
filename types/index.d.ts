import type { Icons } from "@/components/shared/icons";
import type { UserRole } from "@/generated/prisma/enums";

export interface SiteConfig {
  description: string;
  links: {
    twitter: string;
    github: string;
  };
  mailSupport: string;
  name: string;
  ogImage: string;
  url: string;
}

export interface NavItem {
  authorizeOnly?: UserRole;
  badge?: number;
  disabled?: boolean;
  external?: boolean;
  href: string;
  icon?: keyof typeof Icons;
  title: string;
}

export type MainNavItem = NavItem;

export interface MarketingConfig {
  mainNav: MainNavItem[];
}

export interface SidebarNavItem {
  authorizeOnly?: UserRole;
  icon?: keyof typeof Icons;
  items: NavItem[];
  title: string;
}

export interface DocsConfig {
  mainNav: MainNavItem[];
  sidebarNav: SidebarNavItem[];
}

// landing sections
export interface InfoList {
  description: string;
  icon: keyof typeof Icons;
  title: string;
}

export interface InfoLdg {
  description: string;
  image: string;
  list: InfoList[];
  title: string;
}

export interface FeatureLdg {
  description: string;
  icon: keyof typeof Icons;
  link: string;
  title: string;
}

export interface TestimonialType {
  image: string;
  job: string;
  name: string;
  review: string;
}

// Export all types from auth-types
export * from "./auth-types";
export * from "./club-types";
// Export event and club types
export * from "./event-types";
// Export other existing types
export * from "./profile-types";
export * from "./types";

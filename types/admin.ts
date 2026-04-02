/**
 * Centralized types for admin domain
 * These types represent the core entities in the admin interface
 */

/**
 * User role type matching Prisma enum
 */
export type UserRole =
  | "user"
  | "admin"
  | "professor"
  | "institution"
  | "organization";

/**
 * User status type matching Prisma enum
 */
export type UserStatus = "ACTIVE" | "SUSPENDED" | "DELETED" | "PENDING";

/**
 * Complete user entity for admin management
 * Matches Prisma User model with commonly used fields
 */
export interface AdminUser {
  _count?: {
    workspaces: number;
  };
  createdAt: Date;
  email: string;
  emailVerified: boolean;
  id: string;
  image: string | null;
  lastLoginAt: Date | null;
  name: string | null;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  updatedAt: Date;
}

/**
 * Complete workspace entity for admin management
 * Matches Prisma Workspace model with relation counts
 */
export interface AdminWorkspace {
  _count?: {
    members: number;
    invitations: number;
  };
  createdAt: Date;
  id: string;
  image: string | null;
  name: string;
  slug: string;
  updatedAt: Date;
}

/**
 * Minimal user fields for edit operations
 */
export type UserEditFields = Pick<
  AdminUser,
  "id" | "email" | "name" | "image" | "role" | "status" | "phone"
>;

/**
 * Minimal user fields for delete operations
 */
export type UserDeleteFields = Pick<AdminUser, "id" | "email" | "name">;

/**
 * Minimal workspace fields for edit operations
 */
export type WorkspaceEditFields = Pick<
  AdminWorkspace,
  "id" | "name" | "slug" | "image"
>;

/**
 * Minimal workspace fields for delete operations
 */
export type WorkspaceDeleteFields = Pick<
  AdminWorkspace,
  "id" | "name" | "slug"
>;

/**
 * Common dialog props pattern
 * Reusable for all dialog/modal components
 */
export interface BaseDialogProps {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

/**
 * Impersonation status data
 */
export interface ImpersonationStatus {
  adminUser?: {
    id: string;
    email: string;
    name: string | null;
  };
  impersonatedUser?: {
    id: string;
    email: string;
    name: string | null;
    image: string | null;
  };
  isImpersonating: boolean;
}

/**
 * Minimal user fields for impersonation operations
 */
export type ImpersonateUserFields = Pick<
  AdminUser,
  "id" | "email" | "name" | "image" | "role" | "status" | "lastLoginAt"
>;

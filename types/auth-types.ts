import type { User } from "better-auth";
import type { auth } from "@/lib/auth";

export type Session = typeof auth.$Infer.Session;

// Define our custom user properties
export interface CustomUserProperties {
  banExpires?: Date;
  banned?: boolean;
  banReason?: string;
  coverImage?: string;
  displayName?: string;
  instituteId?: string;
  institution?: string;
  phone?: string;
  role: "user" | "professor" | "institution" | "organization" | "admin";
  status: "PENDING" | "ACTIVE" | "REJECTED" | "SUSPENDED";
  username?: string;
}

// Extended user type that combines better-auth User with our custom properties
export type ExtendedUser = User & CustomUserProperties;

// Session user type with all properties
export interface SessionUser extends ExtendedUser {
  banExpires?: Date;
  banned?: boolean;
  banReason?: string;
  coverImage: string;
  createdAt: Date;
  email: string;
  emailVerified: boolean;
  id: string;
  name: string;
  twoFactorEnabled: boolean;
  updatedAt: Date;
}

// Type guard to check if user has a specific role
export function hasRole(
  user: ExtendedUser,
  role: CustomUserProperties["role"]
): boolean {
  return user.role === role;
}

// Type guard to check if user has one of several roles
export function hasAnyRole(
  user: ExtendedUser,
  roles: CustomUserProperties["role"][]
): boolean {
  return roles.includes(user.role);
}

// Type guard to check if user has a specific status
export function hasStatus(
  user: ExtendedUser,
  status: CustomUserProperties["status"]
): boolean {
  return user.status === status;
}

// Check if user can create organizations
export function canCreateOrganizations(user: ExtendedUser): boolean {
  return user.role === "institution" || user.role === "organization";
}

// Check if user is an admin
export function isAdmin(user: ExtendedUser): boolean {
  return user.role === "admin";
}

// Check if user is approved
export function isApproved(user: ExtendedUser): boolean {
  return user.status === "ACTIVE" || user.status === "SUSPENDED";
}

// Check if user is pending approval
export function isPending(user: ExtendedUser): boolean {
  return user.status === "PENDING";
}

// Check if user is rejected
export function isRejected(user: ExtendedUser): boolean {
  return user.status === "REJECTED";
}

// Check if user can review courses (admins and professors)
export function canReviewCourses(user: ExtendedUser): boolean {
  return user.role === "admin" || user.role === "professor";
}

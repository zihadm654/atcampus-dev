import { createAccessControl } from "better-auth/plugins/access";
import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";
import type { UserRole } from "@/generated/prisma/enums";
import type { ProfilePermissions } from "@/types/profile-types";

const statements = {
  ...defaultStatements,
  posts: ["create", "read", "update", "delete", "update:own", "delete:own"],
  jobs: ["create", "read", "update", "delete", "update:own", "delete:own"],
  research: ["create", "read", "update", "delete", "update:own", "delete:own"],
  organizations: [
    "create",
    "read",
    "update",
    "delete",
    "update:own",
    "delete:own",
  ],
  schools: ["create", "read", "update", "delete", "update:own", "delete:own"],
  faculties: ["create", "read", "update", "delete", "update:own", "delete:own"],
  courses: ["create", "read", "update", "delete", "update:own", "delete:own"],
  professors: ["assign", "unassign", "manage"],
  members: ["create", "read", "update", "delete", "invite", "remove"],
  analytics: ["read", "view_private"],
  settings: ["read", "update"],
} as const;

export const ac = createAccessControl(statements);

export const roles = {
  user: ac.newRole({
    posts: ["create", "read", "update:own", "delete:own"],
    research: ["create", "read", "update:own", "delete:own"],
    courses: ["read"],
    schools: ["read"],
    faculties: ["read"],
    jobs: ["read"],
    members: ["read"],
  }),
  professor: ac.newRole({
    posts: ["create", "read", "update:own", "delete:own"],
    research: ["create", "read", "update:own", "delete:own"],
    courses: ["create", "read", "update:own", "delete:own"],
    jobs: ["read"],
    members: ["read"],
  }),
  institution: ac.newRole({
    posts: ["create", "read", "update:own", "delete:own"],
    organizations: ["create", "read", "update:own", "delete:own"],
    research: ["create", "read", "update:own", "delete:own"],
    schools: ["create", "read", "update:own", "delete:own"],
    faculties: ["create", "read", "update:own", "delete:own"],
    courses: ["create", "read", "update:own", "delete:own"],
    professors: ["assign", "unassign", "manage"],
    members: ["create", "read", "update", "delete", "invite", "remove"],
    analytics: ["read", "view_private"],
    settings: ["read", "update"],
  }),
  admin: ac.newRole({
    posts: ["create", "read", "update", "delete", "update:own", "delete:own"],
    organizations: [
      "create",
      "read",
      "update",
      "delete",
      "update:own",
      "delete:own",
    ],
    jobs: ["create", "read", "update", "delete", "update:own", "delete:own"],
    research: [
      "create",
      "read",
      "update",
      "delete",
      "update:own",
      "delete:own",
    ],
    schools: ["create", "read", "update", "delete", "update:own", "delete:own"],
    faculties: [
      "create",
      "read",
      "update",
      "delete",
      "update:own",
      "delete:own",
    ],
    courses: ["create", "read", "update", "delete", "update:own", "delete:own"],
    professors: ["assign", "unassign", "manage"],
    members: ["create", "read", "update", "delete", "invite", "remove"],
    analytics: ["read", "view_private"],
    settings: ["read", "update"],
    ...adminAc.statements,
  }),
  organization: ac.newRole({
    posts: ["create", "read", "update:own", "delete:own"],
    research: ["create", "read", "update:own", "delete:own"],
    jobs: ["create", "read", "update:own", "delete:own"],
    members: ["create", "read", "update", "delete", "invite", "remove"],
  }),
};

// Helper function to calculate profile permissions based on user role and relationship
export function calculateProfilePermissions(
  profileUserId: string,
  loggedInUserId: string,
  profileUserRole: UserRole,
  loggedInUserRole: UserRole
): ProfilePermissions {
  const isOwnProfile = profileUserId === loggedInUserId;
  const isAdmin = loggedInUserRole === "admin";

  return {
    canEdit: isOwnProfile || isAdmin,
    canDelete: isAdmin,
    canManageAcademic:
      (profileUserRole === "institution" && isOwnProfile) ||
      (profileUserRole === "institution" && isAdmin),
    canAssignProfessors:
      (profileUserRole === "institution" && isOwnProfile) ||
      (profileUserRole === "institution" && isAdmin),
    canCreateSchools:
      (profileUserRole === "institution" && isOwnProfile) ||
      (profileUserRole === "institution" && isAdmin),
    canCreateFaculties:
      (profileUserRole === "institution" && isOwnProfile) ||
      (profileUserRole === "institution" && isAdmin),
    canCreateCourses:
      (profileUserRole === "professor" && isOwnProfile) ||
      (profileUserRole === "institution" && isOwnProfile) ||
      isAdmin,
    canCreateJobs:
      (profileUserRole === "organization" && isOwnProfile) ||
      // (profileUserRole === "organization" && isOwnProfile) ||
      isAdmin,
    canViewPrivate:
      isOwnProfile ||
      isAdmin ||
      (profileUserRole === "institution" && loggedInUserRole === "institution"),
  };
}

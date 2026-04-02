/**
 * Workspace-related type definitions
 */

export type WorkspaceRole = "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";

export interface WorkspaceMemberWithUser {
  id: string;
  joinedAt: Date;
  role: WorkspaceRole;
  user: {
    id: string;
    email: string;
    name: string | null;
    image: string | null;
  };
}

export interface PendingInvitation {
  createdAt: Date;
  email: string;
  expiresAt: Date;
  id: string;
  invitedBy: {
    id: string;
    name: string | null;
    email: string;
  };
  role: WorkspaceRole;
  token: string;
}

export interface WorkspaceWithRole {
  createdAt: Date;
  id: string;
  image: string | null;
  memberRole: WorkspaceRole;
  name: string;
  slug: string;
  updatedAt: Date;
}

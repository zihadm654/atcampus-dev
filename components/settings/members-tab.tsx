"use client";

import { IconTrash } from "@tabler/icons-react";
import { Check, Link2, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  cancelInvitation,
  getPendingInvitations,
} from "@/app/actions/workspace-invitations";
import { getWorkspaceMembers } from "@/app/actions/workspace-members";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import type {
  PendingInvitation,
  WorkspaceMemberWithUser,
} from "@/types/workspace";
import { MemberInviteDialog } from "./member-invite-dialog";
import { MembersDataTable } from "./members-data-table";

interface MembersTabProps {
  currentUserId: string;
  workspaceId: string;
}

export function MembersTab({ workspaceId, currentUserId }: MembersTabProps) {
  const [members, setMembers] = useState<WorkspaceMemberWithUser[]>([]);
  const [invitations, setInvitations] = useState<PendingInvitation[]>([]);
  const [isLoadingMembers, setIsLoadingMembers] = useState(true);
  const [isLoadingInvitations, setIsLoadingInvitations] = useState(true);
  const [cancelingInvitationId, setCancelingInvitationId] = useState<
    string | null
  >(null);
  const [copiedInvitationId, setCopiedInvitationId] = useState<string | null>(
    null
  );

  async function loadMembers() {
    setIsLoadingMembers(true);
    try {
      const result = await getWorkspaceMembers(workspaceId);
      if (result.success && result.data) {
        setMembers(result.data);
      } else {
        toast.error(result.error || "Failed to load members");
      }
    } catch (error) {
      console.error("Error loading members:", error);
      toast.error("Failed to load members");
    } finally {
      setIsLoadingMembers(false);
    }
  }

  async function loadInvitations() {
    setIsLoadingInvitations(true);
    try {
      const result = await getPendingInvitations(workspaceId);
      if (result.success && result.data) {
        setInvitations(result.data);
      } else {
        toast.error(result.error || "Failed to load invitations");
      }
    } catch (error) {
      console.error("Error loading invitations:", error);
      toast.error("Failed to load invitations");
    } finally {
      setIsLoadingInvitations(false);
    }
  }

  async function handleCancelInvitation(invitationId: string, email: string) {
    setCancelingInvitationId(invitationId);
    try {
      const result = await cancelInvitation({ invitationId });
      if (result.success) {
        toast.success(`Invitation to ${email} canceled`);
        loadInvitations();
      } else {
        toast.error(result.error || "Failed to cancel invitation");
      }
    } catch (error) {
      console.error("Error canceling invitation:", error);
      toast.error("Failed to cancel invitation");
    } finally {
      setCancelingInvitationId(null);
    }
  }

  async function handleCopyInviteLink(invitationId: string, token: string) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || window.location.origin;
    const inviteUrl = `${baseUrl}/accept-invitation?token=${token}`;

    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopiedInvitationId(invitationId);
      toast.success("Invitation link copied to clipboard!");

      // Reset copied state after 2 seconds
      setTimeout(() => {
        setCopiedInvitationId(null);
      }, 2000);
    } catch (error) {
      console.error("Error copying to clipboard:", error);
      toast.error("Failed to copy link");
    }
  }

  function handleRefresh() {
    loadMembers();
    loadInvitations();
  }

  useEffect(() => {
    loadMembers();
    loadInvitations();
  }, [workspaceId]);

  return (
    <div className="space-y-6">
      {/* Members Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>
                Manage members and their roles in your workspace
              </CardDescription>
            </div>
            <MemberInviteDialog
              onInviteSent={handleRefresh}
              workspaceId={workspaceId}
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoadingMembers ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <MembersDataTable
              currentUserId={currentUserId}
              members={members}
              onUpdate={handleRefresh}
            />
          )}
        </CardContent>
      </Card>

      {/* Pending Invitations Section */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Invitations</CardTitle>
          <CardDescription>
            Invitations that have been sent but not yet accepted
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoadingInvitations ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : invitations.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              No pending invitations
            </div>
          ) : (
            <div className="space-y-4">
              {invitations.map((invitation) => (
                <div
                  className="flex items-center justify-between rounded-lg border p-4"
                  key={invitation.id}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="font-medium">{invitation.email}</p>
                        <p className="text-muted-foreground text-sm">
                          Invited by{" "}
                          {invitation.invitedBy.name ||
                            invitation.invitedBy.email}{" "}
                          on {formatDate(invitation.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground text-sm">
                      Role: {invitation.role}
                    </span>
                    <Button
                      disabled={copiedInvitationId === invitation.id}
                      onClick={() =>
                        handleCopyInviteLink(invitation.id, invitation.token)
                      }
                      size="icon-sm"
                      title="Copy invitation link"
                      variant="ghost"
                    >
                      {copiedInvitationId === invitation.id ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Link2 className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      disabled={cancelingInvitationId === invitation.id}
                      onClick={() =>
                        handleCancelInvitation(invitation.id, invitation.email)
                      }
                      size="icon-sm"
                      title="Cancel invitation"
                      variant="ghost"
                    >
                      {cancelingInvitationId === invitation.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <IconTrash className="h-4 w-4 text-destructive" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

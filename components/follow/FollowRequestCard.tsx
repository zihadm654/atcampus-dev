"use client";

import { formatDistanceToNow } from "date-fns";
import { CheckCircle, Clock, UserPlus, UserX, XCircle } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { FollowRequest } from "@/hooks/useFollowRequests";

interface FollowRequestCardProps {
  isLoading?: boolean;
  isSent?: boolean;
  onAccept?: (requesterId: string) => void;
  onCancel?: (targetId: string) => void;
  onReject?: (requesterId: string) => void;
  request: FollowRequest;
}

export function FollowRequestCard({
  request,
  isSent = false,
  onAccept,
  onReject,
  onCancel,
  isLoading = false,
}: FollowRequestCardProps) {
  const user = isSent ? request.target : request.requester;

  // Guard clause for undefined user
  if (!user) {
    return null;
  }

  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.avatarUrl} />
              <AvatarFallback>
                {user.displayName?.charAt(0) || user.username?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <Link href={`/users/${user.username}`}>
                <h3 className="cursor-pointer font-semibold hover:underline">
                  {user.displayName || user.username}
                </h3>
              </Link>
              {user.headline && (
                <p className="text-muted-foreground text-sm">{user.headline}</p>
              )}
              <div className="mt-1 flex items-center space-x-2">
                <Badge className="text-xs" variant="outline">
                  <Clock className="mr-1 h-3 w-3" />
                  {formatDistanceToNow(new Date(request.createdAt), {
                    addSuffix: true,
                  })}
                </Badge>
                {request.message && (
                  <Badge className="text-xs" variant="secondary">
                    Has message
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {isSent ? (
              <Button
                disabled={isLoading}
                onClick={() => onCancel?.(request.targetId)}
                size="sm"
                variant="outline"
              >
                <UserX className="mr-1 h-4 w-4" />
                Cancel
              </Button>
            ) : (
              <>
                <Button
                  disabled={isLoading}
                  onClick={() => onAccept?.(request.requesterId)}
                  size="sm"
                  variant="default"
                >
                  <CheckCircle className="mr-1 h-4 w-4" />
                  Accept
                </Button>
                <Button
                  disabled={isLoading}
                  onClick={() => onReject?.(request.requesterId)}
                  size="sm"
                  variant="outline"
                >
                  <XCircle className="mr-1 h-4 w-4" />
                  Reject
                </Button>
              </>
            )}
          </div>
        </div>
        {request.message && (
          <div className="mt-3 rounded-lg bg-muted p-3">
            <p className="text-muted-foreground text-sm">{request.message}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface EmptyFollowRequestsProps {
  type: "received" | "sent";
}

export function EmptyFollowRequests({ type }: EmptyFollowRequestsProps) {
  const isReceived = type === "received";

  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-12">
        {isReceived ? (
          <UserPlus className="mb-4 h-12 w-12 text-muted-foreground" />
        ) : (
          <Clock className="mb-4 h-12 w-12 text-muted-foreground" />
        )}
        <h3 className="mb-2 font-semibold text-lg">
          {isReceived ? "No pending requests" : "No sent requests"}
        </h3>
        <p className="text-center text-muted-foreground">
          {isReceived
            ? "When someone wants to follow you, their request will appear here."
            : "Your sent follow requests will appear here while they're pending."}
        </p>
      </CardContent>
    </Card>
  );
}

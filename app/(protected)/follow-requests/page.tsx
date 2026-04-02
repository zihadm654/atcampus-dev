"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import {
  EmptyFollowRequests,
  FollowRequestCard,
} from "@/components/follow/FollowRequestCard";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useAcceptFollowRequest,
  useCancelFollowRequest,
  useFollowRequests,
  useRejectFollowRequest,
} from "@/hooks/useFollowRequests";
import { useUser } from "@/hooks/useUser";
import { filterFollowRequests, getRequestCounts } from "@/lib/follow-utils";

export default function FollowRequestsPage() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState("received");

  const { data: followRequestsData, isLoading } = useFollowRequests(
    user?.id || ""
  );
  const acceptFollowRequest = useAcceptFollowRequest();
  const rejectFollowRequest = useRejectFollowRequest();
  const cancelFollowRequest = useCancelFollowRequest();

  if (!user) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-muted-foreground">
          Please log in to view follow requests.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const allRequests = followRequestsData?.followRequests || [];
  const { received: receivedRequests, sent: sentRequests } =
    filterFollowRequests(user.id, allRequests);
  const { receivedCount, sentCount } = getRequestCounts(user.id, allRequests);

  const handleAccept = (requesterId: string) => {
    acceptFollowRequest.mutate({ userId: requesterId, targetUserId: user.id });
  };

  const handleReject = (requesterId: string) => {
    rejectFollowRequest.mutate({ userId: requesterId, targetUserId: user.id });
  };

  const handleCancel = (targetId: string) => {
    cancelFollowRequest.mutate({ userId: user.id, targetUserId: targetId });
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="mb-8">
        <h1 className="mb-2 font-bold text-3xl">Follow Requests</h1>
        <p className="text-muted-foreground">
          Manage your incoming and outgoing follow requests
        </p>
      </div>

      <Tabs
        className="space-y-4"
        onValueChange={setActiveTab}
        value={activeTab}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger className="relative" value="received">
            Received
            {receivedCount > 0 && (
              <Badge className="ml-2" variant="destructive">
                {receivedCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="sent">
            Sent
            {sentCount > 0 && (
              <Badge className="ml-2" variant="secondary">
                {sentCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent className="space-y-4" value="received">
          {receivedRequests.length === 0 ? (
            <EmptyFollowRequests type="received" />
          ) : (
            receivedRequests.map((request) => (
              <FollowRequestCard
                isLoading={
                  acceptFollowRequest.isPending || rejectFollowRequest.isPending
                }
                key={request.id}
                onAccept={handleAccept}
                onReject={handleReject}
                request={request}
              />
            ))
          )}
        </TabsContent>

        <TabsContent className="space-y-4" value="sent">
          {sentRequests.length === 0 ? (
            <EmptyFollowRequests type="sent" />
          ) : (
            sentRequests.map((request) => (
              <FollowRequestCard
                isLoading={cancelFollowRequest.isPending}
                isSent={true}
                key={request.id}
                onCancel={handleCancel}
                request={request}
              />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

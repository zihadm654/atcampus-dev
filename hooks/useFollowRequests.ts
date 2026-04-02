import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export interface FollowRequest {
  createdAt: string;
  id: string;
  message?: string;
  requester: {
    id: string;
    username: string;
    displayName: string;
    avatarUrl?: string;
    headline?: string;
  };
  requesterId: string;
  respondedAt?: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED" | "CANCELLED";
  target?: {
    id: string;
    username: string;
    displayName: string;
    avatarUrl?: string;
    headline?: string;
  };
  targetId: string;
  updatedAt: string;
}

export interface FollowRequestsResponse {
  followRequests: FollowRequest[];
}

export function useFollowRequests(userId: string) {
  return useQuery<FollowRequestsResponse>({
    queryKey: ["follow-requests", userId],
    queryFn: async () => {
      const response = await fetch(`/api/users/${userId}/follow-requests`);
      if (!response.ok) {
        throw new Error("Failed to fetch follow requests");
      }
      return response.json();
    },
    enabled: !!userId,
  });
}

export function useAcceptFollowRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      targetUserId,
    }: {
      userId: string;
      targetUserId: string;
    }) => {
      const response = await fetch(
        `/api/users/${targetUserId}/follow-requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ action: "accept", userId }),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to accept follow request");
      }
      return response.json();
    },
    onSuccess: () => {
      toast.success("Follow request accepted");
      queryClient.invalidateQueries({ queryKey: ["follow-requests"] });
      queryClient.invalidateQueries({ queryKey: ["follower-info"] });
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to accept follow request"
      );
    },
  });
}

export function useRejectFollowRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      targetUserId,
    }: {
      userId: string;
      targetUserId: string;
    }) => {
      const response = await fetch(
        `/api/users/${targetUserId}/follow-requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ action: "reject", userId }),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to reject follow request");
      }
      return response.json();
    },
    onSuccess: () => {
      toast.success("Follow request rejected");
      queryClient.invalidateQueries({ queryKey: ["follow-requests"] });
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to reject follow request"
      );
    },
  });
}

export function useCancelFollowRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      targetUserId,
    }: {
      userId: string;
      targetUserId: string;
    }) => {
      const response = await fetch(
        `/api/users/${userId}/follow-requests/${targetUserId}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Failed to cancel follow request");
      }
      return response.json();
    },
    onSuccess: () => {
      toast.success("Follow request cancelled");
      queryClient.invalidateQueries({ queryKey: ["follow-requests"] });
      queryClient.invalidateQueries({ queryKey: ["follower-info"] });
    },
    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to cancel follow request"
      );
    },
  });
}

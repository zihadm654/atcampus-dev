import type { FollowRequest } from "@/hooks/useFollowRequests";

export function filterFollowRequests(
  userId: string,
  requests: FollowRequest[] = []
) {
  if (!userId) {
    return { received: [], sent: [] };
  }

  const received = requests.filter(
    (req) => req.targetId === userId && req.status === "PENDING"
  );

  const sent = requests.filter(
    (req) => req.requesterId === userId && req.status === "PENDING"
  );

  return { received, sent };
}

export function getRequestCounts(
  userId: string,
  requests: FollowRequest[] = []
) {
  const { received, sent } = filterFollowRequests(requests, userId);
  return {
    receivedCount: received.length,
    sentCount: sent.length,
    totalCount: requests.length,
  };
}

"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import FollowButton from "@/components/feed/FollowButton";
import { Icons } from "@/components/shared/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import kyInstance from "@/lib/ky";

interface SuggestedUser {
  _count: {
    followers: number;
  };
  bio: string | null;
  id: string;
  image: string | null;
  instituteId: string | null;
  institution: string | null;
  location: string | null;
  name: string;
  username: string;
  website: string | null;
}

// Simplified user type for avatar component
interface AvatarUser {
  image: string | null;
  name: string;
  username: string;
}

interface FollowSuggestionsProps {
  className?: string;
  limit?: number;
}

// Simplified UserAvatar component for this specific use case
function SimpleUserAvatar({
  user,
  size = 48,
  className = "",
}: {
  user: AvatarUser;
  size?: number;
  className?: string;
}) {
  return (
    <Avatar className={className} style={{ width: size, height: size }}>
      {user.image ? (
        <AvatarImage
          alt="Picture"
          referrerPolicy="no-referrer"
          src={user.image}
        />
      ) : (
        <AvatarFallback>
          <span className="sr-only">{user.name || user.username}</span>
          <Icons.user className="size-4" />
        </AvatarFallback>
      )}
    </Avatar>
  );
}

export default function FollowSuggestions({
  limit = 3,
  className,
}: FollowSuggestionsProps) {
  const {
    data: suggestedUsers,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["follow-suggestions", limit],
    queryFn: async () => {
      const response = await kyInstance
        .get(`/api/users/suggestions?limit=${limit}`)
        .json<{ suggestions: SuggestedUser[] }>();
      return response.suggestions;
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  if (isLoading) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>People you may know</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div className="flex items-center space-x-3" key={i}>
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !suggestedUsers || suggestedUsers.length === 0) {
    return null;
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>People you may know</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {suggestedUsers.map((user) => (
            <div className="flex items-center justify-between" key={user.id}>
              <div className="flex items-center space-x-3">
                <Link href={`/${user.username}`}>
                  <SimpleUserAvatar
                    className="cursor-pointer"
                    size={48}
                    user={{
                      image: user.image,
                      name: user.name,
                      username: user.username,
                    }}
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/${user.username}`}>
                    <h4 className="cursor-pointer truncate font-semibold text-sm hover:underline">
                      {user.name || user.username}
                    </h4>
                  </Link>
                  <p className="truncate text-muted-foreground text-sm">
                    @{user.username}
                  </p>
                  {user.bio && (
                    <p className="truncate text-muted-foreground text-xs">
                      {user.bio}
                    </p>
                  )}
                  <p className="text-muted-foreground text-xs">
                    {user._count.followers} followers
                  </p>
                </div>
              </div>
              <FollowButton userId={user.id} />
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Button asChild className="w-full" size="sm" variant="ghost">
            <Link href="/search">View all suggestions</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

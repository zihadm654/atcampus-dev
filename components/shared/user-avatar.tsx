"use client";
import type { AvatarRootProps } from "@base-ui/react";
import { Icons } from "@/components/shared/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/generated/prisma/client";

interface UserAvatarProps extends AvatarRootProps {
  user: Pick<User, "image" | "name" | "username">;
}

export function UserAvatar({ user, ...props }: UserAvatarProps) {
  return (
    <Avatar {...props}>
      {user.image ? (
        <AvatarImage
          alt="Picture"
          referrerPolicy="no-referrer"
          src={user.image || "/_static/avatars/shadcn.jpeg"}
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

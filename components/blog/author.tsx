import Link from "next/link";

import BlurImage from "@/lib/blog/blur-image";
import { timeAgo } from "@/lib/utils";

type Author = {
  name: string;
  image: string;
};

type Authors = {
  [key: string]: Author;
};

export const authors: Authors = {
  codehagen: {
    name: "Christer Hagen",
    image:
      "https://imagedelivery.net/r-6-yk-gGPtjfbIST9-8uA/addc4b60-4c8f-47d7-10ab-6f9048432500/public",
  },
};

export default function Author({
  username,
  updatedAt,
  imageOnly,
}: {
  username: string;
  updatedAt?: string;
  imageOnly?: boolean;
}) {
  if (!authors[username]) {
    console.error(`Author not found: ${username}`);
    return null;
  }

  return imageOnly ? (
    <BlurImage
      alt={authors[username].name}
      className="rounded-full transition-all group-hover:brightness-90"
      height={36}
      src={authors[username].image}
      width={36}
    />
  ) : updatedAt ? (
    <div className="flex items-center space-x-3">
      <BlurImage
        alt={authors[username].name}
        className="rounded-full"
        height={36}
        src={authors[username].image}
        width={36}
      />
      <div className="flex flex-col">
        <p className="text-sm text-warm-white/80">
          Written by {authors[username].name}
        </p>
        <time
          className="font-light text-sm text-warm-white/60"
          dateTime={updatedAt}
        >
          Last updated {timeAgo(new Date(updatedAt))}
        </time>
      </div>
    </div>
  ) : (
    <Link
      className="group flex items-center space-x-3"
      href={`https://twitter.com/${username}`}
      rel="noopener noreferrer"
      target="_blank"
    >
      <BlurImage
        alt={authors[username].name}
        className="rounded-full transition-all group-hover:brightness-90"
        height={40}
        src={authors[username].image}
        width={40}
      />
      <div className="flex flex-col">
        <p className="font-semibold text-warm-white">
          {authors[username].name}
        </p>
        <p className="text-sm text-warm-white/60">@{username}</p>
      </div>
    </Link>
  );
}

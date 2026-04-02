"use client";

import { IconList } from "@tabler/icons-react";
import Link from "next/link";
import useCurrentAnchor from "@/lib/blog/use-current-anchor";
import { cn } from "@/lib/utils";

export default function TableOfContents({
  items,
}: {
  items: {
    title: string;
    slug: string;
  }[];
}) {
  const currentAnchor = useCurrentAnchor();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-warm-white/60">
        <IconList className="h-5 w-5" />
        <span className="font-medium text-sm">On this page</span>
      </div>
      <div className="grid gap-4 border-warm-grey-2/20 border-l-2">
        {items.map((item, idx) => (
          <Link
            className={cn(
              "-ml-0.5 pl-4 text-sm text-warm-white/60 transition-colors",
              {
                "border-warm-white border-l-2 text-warm-white hover:text-warm-white":
                  currentAnchor ? currentAnchor === item.slug : idx === 0,
                "hover:text-warm-white/80": currentAnchor
                  ? currentAnchor !== item.slug
                  : idx !== 0,
              }
            )}
            href={`#${item.slug}`}
            key={item.slug}
          >
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

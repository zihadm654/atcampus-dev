import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { formatDate } from "@/lib/utils";

import { authors } from "./author";

interface BlogPost {
  _meta?: Record<string, unknown>;
  author: string;
  categories?: string[];
  githubRepos?: string[];
  image: string;
  images?: string[];
  mdx?: string;
  publishedAt: string;
  readingTime?: number;
  related?: string[];
  slug: string;
  summary: string;
  tableOfContents?: { title: string; slug: string }[];
  title: string;
  tweetIds?: string[];
}

export default function BlogCard({
  data,
  priority,
}: {
  data: BlogPost & {
    blurDataURL: string;
  };
  priority?: boolean;
}) {
  return (
    <div className="group relative">
      <article className="group relative space-y-6 rounded-xl">
        <div className="rounded-xl border border-transparent bg-card/75 p-0.5 shadow-md ring-1 ring-border-illustration hover:bg-card/50">
          <div className="relative aspect-video overflow-hidden rounded-[10px] before:absolute before:inset-0 before:rounded-[10px] before:border before:border-border-illustration">
            <Image
              alt={data.title}
              blurDataURL={data.blurDataURL}
              className="h-full w-full object-cover"
              height={630}
              loading={priority ? "eager" : "lazy"}
              placeholder="blur"
              priority={priority}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              src={data.image}
              width={1200}
            />
          </div>
        </div>

        <div className="grid gap-3 p-0.5">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <time dateTime={data.publishedAt}>
              {formatDate(data.publishedAt)}
            </time>
            {data.readingTime && (
              <>
                <span>•</span>
                <span>{data.readingTime} min read</span>
              </>
            )}
          </div>
          <h2 className="text-balance font-semibold text-foreground text-lg md:text-xl">
            <Link
              className="before:absolute before:inset-0"
              href={`/blog/${data.slug}`}
            >
              {data.title}
            </Link>
          </h2>
          <p className="text-muted-foreground">{data.summary}</p>

          <div className="grid grid-cols-[1fr_auto] items-end gap-2 pt-4">
            <div className="space-y-2">
              {authors[data.author] && (
                <div className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <div className="aspect-square size-6 overflow-hidden rounded-md border border-transparent bg-card shadow-black/15 shadow-md ring-1 ring-border-illustration">
                    <img
                      alt={authors[data.author].name}
                      className="size-full object-cover"
                      decoding="async"
                      height={460}
                      loading="lazy"
                      src={authors[data.author].image}
                      width={460}
                    />
                  </div>
                  <span className="line-clamp-1 text-muted-foreground text-sm">
                    {authors[data.author].name}
                  </span>
                </div>
              )}
            </div>
            <div className="flex h-6 items-center">
              <span
                // aria-label={`Read ${data.title}`}
                className="flex items-center gap-1 font-medium text-primary text-sm transition-colors duration-200 group-hover:text-foreground"
              >
                Read
                <ChevronRight
                  aria-hidden="true"
                  className="size-3.5 translate-y-px duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2.5}
                />
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

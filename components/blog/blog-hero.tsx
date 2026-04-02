"use client";

import { cn } from "@/lib/utils";

type Category =
  | "company"
  | "marketing"
  | "newsroom"
  | "partners"
  | "engineering"
  | "press";

type Filter = "all" | Category;

interface BlogHeroProps {
  activeFilter: Filter;
  categoryCounts: Record<Filter, number>;
  filters: Filter[];
  setActiveFilter: (filter: Filter) => void;
}

export function BlogHero({
  activeFilter,
  setActiveFilter,
  categoryCounts,
  filters,
}: BlogHeroProps) {
  return (
    <div className="@container bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-md">
          <span className="text-muted-foreground">Blog</span>
          <h2 className="mt-4 text-balance font-semibold text-4xl text-muted-foreground">
            News, insights and more from{" "}
            <strong className="font-semibold text-foreground">
              Tailark Quartz
            </strong>
          </h2>
        </div>

        <div className="mt-12 mb-6 -ml-0.5 flex justify-between gap-4 max-md:-mx-6 md:mt-16">
          <div
            aria-label="Blog categories"
            className="-ml-0.5 flex snap-x snap-mandatory overflow-x-auto py-3 max-md:px-6"
            role="tablist"
          >
            {filters.map((category, index) => (
              <button
                aria-selected={activeFilter === category}
                className="group snap-center px-1 text-muted-foreground disabled:pointer-events-none disabled:opacity-50"
                disabled={categoryCounts[category] === 0}
                key={index}
                onClick={() => setActiveFilter(category)}
                role="tab"
                type="button"
              >
                <span
                  className={cn(
                    "flex w-fit items-center gap-2 rounded-md px-3 py-1 text-sm transition-colors [&>svg]:size-4",
                    activeFilter === category
                      ? "bg-card font-medium text-primary shadow-sm ring-1 ring-foreground/5"
                      : "hover:text-foreground group-hover:bg-foreground/5"
                  )}
                >
                  <span className="capitalize">{category}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

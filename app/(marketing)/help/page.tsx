import type { Metadata } from "next";
import CategoryCard from "@/components/blog/category-card";
import HelpArticleLink from "@/components/blog/help-article-link";
import MaxWidthWrapper from "@/components/blog/max-width-wrapper";
import SearchButton from "@/components/blog/search-button";
import { getPopularArticles, HELP_CATEGORIES } from "@/lib/blog/content";
import { constructMetadata } from "@/lib/constructMetadata";

export const metadata: Metadata = constructMetadata({
  title: "HagenKit Help Center",
  description:
    "Find HagenKit guides, troubleshooting steps, and expert workflows that help teams ship launches faster, stay organized, and resolve roadblocks.",
});

export default function HelpCenter() {
  const popularArticles = getPopularArticles();

  return (
    <>
      <MaxWidthWrapper className="max-w-screen-lg pt-28">
        <div className="flex flex-col space-y-4 pb-10">
          <h1 className="font-bold font-display text-gray-700 text-xl sm:text-3xl">
            👋 How can we help you ship faster with HagenKit?
          </h1>
          <SearchButton />
        </div>
      </MaxWidthWrapper>

      <div className="relative">
        <div className="absolute top-28 h-full w-full border border-gray-200 bg-white/50 shadow-[inset_10px_-50px_94px_0_rgb(199,199,199,0.2)] backdrop-blur-lg" />
        <MaxWidthWrapper className="max-w-screen-lg pb-20">
          <div className="relative mb-10 rounded-xl border border-gray-200 bg-white px-4 py-6">
            <h2 className="px-4 font-bold font-display text-2xl text-gray-700">
              Popular Articles
            </h2>
            <div className="mt-4 grid gap-2 md:grid-cols-2">
              {popularArticles.map((article) => (
                <HelpArticleLink article={article} key={article.slug} />
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {HELP_CATEGORIES.map((category) => (
              <CategoryCard
                description={category.description}
                href={`/help/category/${category.slug}`}
                icon={category.icon}
                key={category.slug}
                name={category.title}
                pattern={{
                  y: 16,
                  squares: [
                    [0, 1],
                    [1, 3],
                  ],
                }}
              />
            ))}
          </div>
        </MaxWidthWrapper>
      </div>
    </>
  );
}

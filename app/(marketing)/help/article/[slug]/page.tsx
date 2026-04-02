import { allHelpPosts, type HelpPost } from "content-collections";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Author from "@/components/blog/author";
import Feedback from "@/components/blog/feedback";
import HelpArticleLink from "@/components/blog/help-article-link";
import MaxWidthWrapper from "@/components/blog/max-width-wrapper";
import { MDX } from "@/components/blog/mdx";
import SearchButton from "@/components/blog/search-button";
import TableOfContents from "@/components/blog/table-of-contents";
import { HELP_CATEGORIES } from "@/lib/blog/content";
import { getBlurDataURL } from "@/lib/blog/images";
import {
  generateBreadcrumbStructuredData,
  generateHelpArticleStructuredData,
  StructuredData,
} from "@/lib/blog/structured-data";
import { constructMetadata } from "@/lib/constructMetadata";

export async function generateStaticParams() {
  return allHelpPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = allHelpPosts.find((post) => post.slug === slug);
  if (!post) {
    return;
  }

  const { title, summary } = post;

  return constructMetadata({
    title: `${title} – HagenKit Help Center`,
    description: summary,
    image: `/api/og/help?title=${encodeURIComponent(
      title
    )}&summary=${encodeURIComponent(summary)}`,
  });
}

export default async function HelpArticle({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const data = allHelpPosts.find((post) => post.slug === slug);
  if (!data) {
    notFound();
  }
  const category = HELP_CATEGORIES.find(
    (category) => data.categories[0] === category.slug
  );
  if (!category) {
    notFound();
  }

  const imageSources = Array.isArray(data.images) ? data.images : [];

  const images = await Promise.all(
    imageSources.map(async (src: string) => ({
      src,
      blurDataURL: await getBlurDataURL(src),
    }))
  );

  const relatedArticles =
    (data.related
      ?.map((slug) => allHelpPosts.find((post) => post.slug === slug))
      .filter(Boolean) as HelpPost[]) || [];

  // Generate structured data
  const helpArticleStructuredData = generateHelpArticleStructuredData(data);
  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: "Help Center", url: "/help" },
    { name: category.title, url: `/help/category/${category.slug}` },
    { name: data.title, url: `/help/article/${data.slug}` },
  ]);

  return (
    <>
      <StructuredData data={helpArticleStructuredData} />
      <StructuredData data={breadcrumbStructuredData} />
      <MaxWidthWrapper className="mt-28 flex max-w-screen-lg flex-col py-10">
        <SearchButton />
      </MaxWidthWrapper>

      <div className="bg-white/50 shadow-[inset_10px_-50px_94px_0_rgb(199,199,199,0.2)] backdrop-blur-lg">
        <MaxWidthWrapper className="grid max-w-screen-lg grid-cols-4 gap-10 py-10">
          <div className="col-span-4 flex flex-col space-y-8 sm:col-span-3 sm:pr-10">
            <div className="flex items-center space-x-2">
              <Link
                className="whitespace-nowrap font-medium text-gray-500 text-sm hover:text-gray-800"
                href="/help"
              >
                All Categories
              </Link>
              <ChevronRight className="h-4 w-4 text-gray-400" />
              <Link
                className="whitespace-nowrap font-medium text-gray-500 text-sm hover:text-gray-800"
                href={`/help/category/${category.slug}`}
              >
                {category.title}
              </Link>
              <ChevronRight className="h-4 w-4 text-gray-400" />
              <Link
                className="truncate font-medium text-gray-500 text-sm hover:text-gray-800"
                href={`/help/article/${data.slug}`}
              >
                {data.title}
              </Link>
            </div>
            <div className="flex flex-col space-y-4">
              <Link href={`/help/article/${data.slug}`}>
                <h1 className="!leading-snug font-bold font-display text-3xl sm:text-4xl">
                  {data.title}
                </h1>
              </Link>
              <p className="text-gray-500">{data.summary}</p>
              <Author updatedAt={data.updatedAt} username={data.author} />
            </div>
            <MDX code={data.mdx} images={images} />
            {relatedArticles.length > 0 && (
              <div className="flex flex-col space-y-4 border-gray-200 border-t pt-8">
                <h2 className="font-bold font-display text-xl sm:text-2xl">
                  Related Articles
                </h2>
                <div className="grid gap-2 rounded-xl border border-gray-200 bg-white p-4">
                  {relatedArticles.map((article) => (
                    <HelpArticleLink article={article} key={article.slug} />
                  ))}
                </div>
              </div>
            )}
            <Feedback />
          </div>
          <div className="sticky top-20 col-span-1 hidden flex-col space-y-10 divide-y divide-gray-200 self-start sm:flex">
            {data.tableOfContents.length > 0 && (
              <TableOfContents items={data.tableOfContents} />
            )}
            <div className="flex justify-center pt-5">
              <Link
                className="text-gray-500 text-xs transition-colors hover:text-gray-800"
                href={`https://github.com/codehagen/hagenkit/blob/main/content/help/${slug}.mdx`}
                rel="noopener noreferrer"
                target="_blank"
              >
                Found a typo? Edit this page ↗
              </Link>
            </div>
          </div>
        </MaxWidthWrapper>
      </div>
    </>
  );
}

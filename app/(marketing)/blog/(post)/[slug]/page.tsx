import { allBlogPosts } from "content-collections";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Author from "@/components/blog/author";
import MaxWidthWrapper from "@/components/blog/max-width-wrapper";
import { MDX } from "@/components/blog/mdx";
import BlurImage from "@/lib/blog/blur-image";
import { BLOG_CATEGORIES } from "@/lib/blog/content";
import { getBlurDataURL } from "@/lib/blog/images";
import {
  generateBlogPostStructuredData,
  generateBreadcrumbStructuredData,
  StructuredData,
} from "@/lib/blog/structured-data";
import { constructMetadata } from "@/lib/constructMetadata";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  return allBlogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = allBlogPosts.find((post) => post.slug === slug);
  if (!post) {
    return;
  }

  const { title, seoTitle, summary, seoDescription, image } = post;

  return constructMetadata({
    title: `${seoTitle || title} – HagenKit`,
    description: seoDescription || summary,
    image,
  });
}

export default async function BlogArticle({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const data = allBlogPosts.find((post) => post.slug === slug);
  if (!data) {
    notFound();
  }

  const imageSources = Array.isArray(data.images) ? data.images : [];

  const [thumbnailBlurhash, images] = await Promise.all([
    getBlurDataURL(data.image),
    Promise.all(
      imageSources.map(async (src: string) => ({
        src,
        blurDataURL: await getBlurDataURL(src),
      }))
    ),
  ]);

  const category = BLOG_CATEGORIES.find(
    (category) => category.slug === data.categories[0]
  );

  const relatedArticles = (data.related || [])
    .map((slug) => allBlogPosts.find((post) => post.slug === slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  // Generate structured data
  const blogPostStructuredData = generateBlogPostStructuredData(data);
  const breadcrumbStructuredData = category
    ? generateBreadcrumbStructuredData([
        { name: "Blog", url: "/blog" },
        { name: category.title, url: `/blog/category/${category.slug}` },
        { name: data.title, url: `/blog/${data.slug}` },
      ])
    : generateBreadcrumbStructuredData([
        { name: "Blog", url: "/blog" },
        { name: data.title, url: `/blog/${data.slug}` },
      ]);

  return (
    <>
      <StructuredData data={blogPostStructuredData} />
      <StructuredData data={breadcrumbStructuredData} />
      <MaxWidthWrapper className="pt-28">
        <div className="flex max-w-screen-md flex-col space-y-4">
          {category && (
            <Link
              className="text-gray-500 text-sm hover:text-gray-800"
              href={`/blog/category/${category.slug}`}
            >
              ← {category.title}
            </Link>
          )}
          <h1 className="font-display font-extrabold text-3xl text-gray-700 [text-wrap:balance] sm:text-4xl sm:leading-snug">
            {data.title}
          </h1>
          <p className="text-gray-500 text-xl">{data.summary}</p>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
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
        </div>
      </MaxWidthWrapper>

      <div className="relative pb-16">
        <div className="absolute top-52 h-[calc(100%-13rem)] w-full border border-gray-200 bg-white/50 shadow-[inset_10px_-50px_94px_0_rgb(199,199,199,0.2)] backdrop-blur-lg" />
        <MaxWidthWrapper className="grid grid-cols-4 gap-5 px-0 pt-10 lg:gap-10">
          <div className="relative col-span-4 flex flex-col space-y-8 bg-white sm:rounded-t-xl sm:border sm:border-gray-200 md:col-span-3">
            <BlurImage
              alt={data.title}
              blurDataURL={thumbnailBlurhash}
              className="aspect-[1200/630] rounded-t-xl object-cover"
              height={630}
              priority // cause it's above the fold
              src={data.image}
              width={1200}
            />
            <MDX
              className="px-5 pt-4 pb-20 sm:px-10"
              code={data.mdx}
              images={images.map((image) => ({
                ...image,
                alt: data.title,
              }))}
            />
          </div>
          <div className="sticky top-20 col-span-1 mt-48 hidden flex-col divide-y divide-gray-200 self-start sm:flex">
            <div className="flex flex-col space-y-4 py-5">
              <p className="text-gray-500 text-sm">Written by</p>
              <Author updatedAt={data.publishedAt} username={data.author} />
            </div>
            {relatedArticles.length > 0 && (
              <div className="flex flex-col space-y-4 py-5">
                <p className="text-gray-500 text-sm">Read more</p>
                <ul className="flex flex-col space-y-4">
                  {relatedArticles.map((post) => (
                    <li key={post.slug}>
                      <Link
                        className="group flex flex-col space-y-2"
                        href={`/blog/${post.slug}`}
                      >
                        <p className="font-semibold text-gray-700 underline-offset-4 group-hover:underline">
                          {post.title}
                        </p>
                        <p className="line-clamp-2 text-gray-500 text-sm underline-offset-2 group-hover:underline">
                          {post.summary}
                        </p>
                        <p className="text-gray-400 text-xs underline-offset-2 group-hover:underline">
                          {formatDate(post.publishedAt)}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </MaxWidthWrapper>
      </div>
    </>
  );
}

import { allAuthors, allBlogPosts, allHelpPosts } from "content-collections";
import { Github, Globe, Linkedin, Twitter } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MaxWidthWrapper from "@/components/blog/max-width-wrapper";
import { MDX } from "@/components/blog/mdx";
import BlurImage from "@/lib/blog/blur-image";
import { constructMetadata } from "@/lib/constructMetadata";

export async function generateStaticParams() {
  return allAuthors.map((author) => ({
    slug: author.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const author = allAuthors.find((author) => author.slug === slug);
  if (!author) {
    return;
  }

  return constructMetadata({
    title: `${author.name} - Author Profile`,
    description: author.bio,
    image: author.avatar,
  });
}

export default async function AuthorProfile({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const author = allAuthors.find((author) => author.slug === slug);

  if (!author) {
    notFound();
  }

  // Find all blog posts by this author
  const authorBlogPosts = allBlogPosts.filter(
    (post) => post.author === slug || post.author === author.name
  );

  // Find all help articles by this author
  const authorHelpPosts = allHelpPosts.filter(
    (post) => post.author === slug || post.author === author.name
  );

  const totalArticles = authorBlogPosts.length + authorHelpPosts.length;

  return (
    <MaxWidthWrapper className="py-28">
      <div className="mx-auto max-w-4xl">
        {/* Author Header */}
        <div className="mb-12 flex flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
          <BlurImage
            alt={author.name}
            className="h-40 w-40 rounded-full object-cover ring-4 ring-gray-100"
            height={160}
            src={author.avatar}
            width={160}
          />
          <div className="flex-1">
            <h1 className="mb-2 font-bold font-display text-4xl text-gray-900">
              {author.name}
            </h1>
            <p className="mb-4 text-gray-600 text-xl">{author.role}</p>
            <p className="mb-4 text-gray-700 text-lg leading-relaxed">
              {author.bio}
            </p>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-4 sm:justify-start">
              {author.twitter && (
                <a
                  aria-label="Twitter"
                  className="text-gray-600 transition-colors hover:text-blue-500"
                  href={author.twitter}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              )}
              {author.linkedin && (
                <a
                  aria-label="LinkedIn"
                  className="text-gray-600 transition-colors hover:text-blue-700"
                  href={author.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {author.github && (
                <a
                  aria-label="GitHub"
                  className="text-gray-600 transition-colors hover:text-gray-900"
                  href={author.github}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}
              {author.website && (
                <a
                  aria-label="Website"
                  className="text-gray-600 transition-colors hover:text-gray-900"
                  href={author.website}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Globe className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Author Bio Content */}
        <div className="mb-12 rounded-lg border border-gray-200 bg-white p-8">
          <MDX code={author.mdx} />
        </div>

        {/* Author Statistics */}
        <div className="mb-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white p-6 text-center">
            <p className="font-bold text-4xl text-gray-900">{totalArticles}</p>
            <p className="text-gray-600 text-sm">Total Articles</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 text-center">
            <p className="font-bold text-4xl text-gray-900">
              {authorBlogPosts.length}
            </p>
            <p className="text-gray-600 text-sm">Blog Posts</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 text-center">
            <p className="font-bold text-4xl text-gray-900">
              {authorHelpPosts.length}
            </p>
            <p className="text-gray-600 text-sm">Help Articles</p>
          </div>
        </div>

        {/* Recent Blog Posts */}
        {authorBlogPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="mb-6 font-bold font-display text-2xl text-gray-900">
              Recent Blog Posts
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {authorBlogPosts.slice(0, 6).map((post) => (
                <Link
                  className="group rounded-lg border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
                  href={`/blog/${post.slug}`}
                  key={post.slug}
                >
                  <h3 className="mb-2 font-semibold text-gray-900 group-hover:text-blue-600">
                    {post.title}
                  </h3>
                  <p className="mb-4 line-clamp-2 text-gray-600 text-sm">
                    {post.summary}
                  </p>
                  <div className="flex items-center justify-between text-gray-500 text-xs">
                    {/*<span>{formatDate(post.publishedAt, "MMM D, YYYY")}</span>*/}
                    {post.readingTime && (
                      <span>{post.readingTime} min read</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
            {authorBlogPosts.length > 6 && (
              <div className="mt-6 text-center">
                <Link
                  className="font-medium text-blue-600 text-sm hover:text-blue-700"
                  href="/blog"
                >
                  View all blog posts →
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Recent Help Articles */}
        {authorHelpPosts.length > 0 && (
          <div>
            <h2 className="mb-6 font-bold font-display text-2xl text-gray-900">
              Help Articles
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {authorHelpPosts.slice(0, 6).map((post) => (
                <Link
                  className="group rounded-lg border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
                  href={`/help/article/${post.slug}`}
                  key={post.slug}
                >
                  <h3 className="mb-2 font-semibold text-gray-900 group-hover:text-blue-600">
                    {post.title}
                  </h3>
                  <p className="mb-4 line-clamp-2 text-gray-600 text-sm">
                    {post.summary}
                  </p>
                  <div className="flex items-center justify-between text-gray-500 text-xs">
                    {/*<span>Updated {formatDate(post.updatedAt)}</span>*/}
                    {post.readingTime && (
                      <span>{post.readingTime} min read</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
            {authorHelpPosts.length > 6 && (
              <div className="mt-6 text-center">
                <Link
                  className="font-medium text-blue-600 text-sm hover:text-blue-700"
                  href="/help"
                >
                  View all help articles →
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </MaxWidthWrapper>
  );
}

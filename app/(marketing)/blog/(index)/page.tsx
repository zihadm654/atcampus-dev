import { Suspense } from "react";
import BlogPageSkeleton from "@/components/blog/blog-page-skeleton";
import BlogClient from "./blog-client";

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogPageSkeleton />}>
      <BlogClient />
    </Suspense>
  );
}

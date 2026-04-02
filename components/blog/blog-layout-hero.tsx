"use client";

import { IconCheck, IconList } from "@tabler/icons-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

import { BLOG_CATEGORIES } from "@/lib/blog/content";
import { cn } from "@/lib/utils";

import MaxWidthWrapper from "./max-width-wrapper";
import Popover from "./popover";

export default function BlogLayoutHero() {
  const { slug } = useParams() as { slug?: string };

  const data = BLOG_CATEGORIES.find((category) => category.slug === slug);

  const [openPopover, setOpenPopover] = useState(false);

  return (
    <>
      <MaxWidthWrapper>
        <div className="max-w-screen-sm pt-32 pb-16 md:pt-40 md:pb-15">
          <h1 className="font-display font-extrabold text-3xl text-warm-white sm:text-4xl">
            {data?.title || "HagenKit Blog"}
          </h1>
          <p className="mt-4 text-warm-white/80 text-xl">
            {data?.description ||
              "Insights, product updates, and playbooks from the HagenKit team."}
          </p>
          <nav className="mt-6 hidden w-fit items-center space-x-2 rounded-full border border-warm-grey/20 bg-warm-white/5 p-2 backdrop-blur-sm md:flex">
            <CategoryLink active={!slug} href="/blog" title="Overview" />
            {BLOG_CATEGORIES.map((category) => (
              <CategoryLink
                active={category.slug === slug}
                href={`/blog/category/${category.slug}`}
                key={category.slug}
                title={category.title}
              />
            ))}
            <CategoryLink href="/customers" title="Customers" />
          </nav>
        </div>
      </MaxWidthWrapper>
      <div className="border-warm-grey/20 border-t shadow-[inset_10px_-50px_94px_0_rgb(199,199,199,0.2)] backdrop-blur-lg">
        <Popover
          content={
            <div className="w-full p-4">
              <CategoryLink
                active={!slug}
                href="/blog"
                mobile
                setOpenPopover={setOpenPopover}
                title="Overview"
              />
              {BLOG_CATEGORIES.map((category) => (
                <CategoryLink
                  active={category.slug === slug}
                  href={`/blog/category/${category.slug}`}
                  key={category.slug}
                  mobile
                  setOpenPopover={setOpenPopover}
                  title={category.title}
                />
              ))}
              <CategoryLink
                href="#"
                mobile
                setOpenPopover={setOpenPopover}
                title="Customer Stories"
              />
              <CategoryLink
                href="#"
                mobile
                setOpenPopover={setOpenPopover}
                title="Product Updates"
              />
            </div>
          }
          mobileOnly
          openPopover={openPopover}
          setOpenPopover={setOpenPopover}
        >
          <button
            className="flex w-full items-center space-x-2 border-warm-grey/20 border-t px-2.5 py-4 text-sm text-warm-white/80"
            onClick={() => {
              setOpenPopover(!openPopover);
            }}
            type="button"
          >
            <IconList className="text-warm-white/60" size={16} />
            <p>Categories</p>
          </button>
        </Popover>
      </div>
    </>
  );
}

const CategoryLink = ({
  title,
  href,
  active,
  mobile,
  setOpenPopover,
}: {
  title: string;
  href: string;
  active?: boolean;
  mobile?: boolean;
  setOpenPopover?: (open: boolean) => void;
}) => {
  if (mobile) {
    return (
      <Link
        href={href}
        {...(setOpenPopover && {
          onClick: () => setOpenPopover(false),
        })}
        className="flex w-full items-center justify-between rounded-md p-2 text-warm-white/80 transition-colors hover:bg-warm-white/5 active:bg-warm-white/10"
      >
        <p className="text-sm">{title}</p>
        {active && <IconCheck className="text-warm-white/60" size={16} />}
      </Link>
    );
  }
  return (
    <Link className="relative z-10" href={href}>
      <div
        className={cn(
          "rounded-full px-4 py-2 text-sm transition-all",
          active
            ? "bg-warm-white/10 text-warm-white"
            : "text-warm-white/80 hover:bg-warm-white/5 active:bg-warm-white/10"
        )}
      >
        {title}
      </div>
      {active && (
        <motion.div
          className="absolute top-0 left-0 h-full w-full rounded-full bg-gradient-to-tr from-warm-grey/20 via-warm-grey/10 to-warm-grey/20"
          layoutId="indicator"
          style={{ zIndex: -1 }}
        />
      )}
    </Link>
  );
};

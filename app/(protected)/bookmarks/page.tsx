import type { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";
import Bookmarks from "./Bookmarks";

export const metadata: Metadata = constructMetadata({
  title: "Bookmarks – AtCampus",
  description: "Latest news and updates from Next AtCampus.",
});

export default function Page() {
  return (
    <div className="w-full min-w-0 space-y-5">
      <h1 className="font-bold text-2xl">Bookmarks</h1>
      <Bookmarks />
    </div>
  );
}

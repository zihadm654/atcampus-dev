"use client";

import { IconSearch } from "@tabler/icons-react";
import useCMDK from "./cmdk";

// import { AppContext } from "@/components/providers"

export default function SearchButton() {
  const { setShowCMDK, CMDK } = useCMDK();

  return (
    <>
      <button
        className="group relative flex focus:outline-none"
        onClick={() => setShowCMDK(true)}
        type="button"
      >
        <IconSearch className="absolute inset-y-0 left-4 z-10 my-auto h-4 w-4 text-muted-foreground" />
        <div className="w-full rounded-xl border border-border bg-background p-3 pl-12 text-left text-muted-foreground transition-colors group-active:bg-muted">
          Search articles...
        </div>
        <span className="absolute inset-y-0 right-4 my-auto h-5 text-muted-foreground text-sm">
          ⌘K
        </span>
      </button>
      <CMDK />
    </>
  );
}

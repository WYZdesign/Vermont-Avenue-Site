"use client";

import { useState } from "react";
import { ReleaseItem } from "@/components/ReleaseItem";
import type { Release } from "@/lib/content";

/**
 * Accordion grid for releases: at most one embedded player is open at a
 * time. Expanding animates the row open in normal flow, so everything
 * below shifts down cleanly instead of being overlapped or cropped.
 */
export function ReleasesGrid({
  releases,
  className = "",
}: {
  releases: Release[];
  className?: string;
}) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className={className}>
      {releases.map((release) => {
        const key = release.url + release.cover;
        return (
          <ReleaseItem
            key={key}
            release={release}
            open={openKey === key}
            onToggle={() => setOpenKey((cur) => (cur === key ? null : key))}
          />
        );
      })}
    </div>
  );
}

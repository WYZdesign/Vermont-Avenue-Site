"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Release } from "@/lib/content";

export function ReleaseItem({ release }: { release: Release }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="group">
      <div className="duotone relative aspect-square w-full border border-[var(--line)]">
        <Image
          src={release.cover}
          alt={release.title + " cover"}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
        />
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div className="min-w-0 flex-1">
          <Link
            href={release.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center text-sm font-medium leading-snug hover:underline"
          >
            {release.title}
          </Link>
          <p className="mt-0.5 text-[0.75rem] uppercase leading-snug tracking-[0.14em] muted line-clamp-2 break-words">
            {release.artist}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
          <span className="text-[0.7rem] muted">{release.year}</span>
          {release.embed && (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--line)] px-3 py-0.5 text-[0.54rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-forest hover:text-bone"
              aria-expanded={open}
            >
              {open ? "Close" : "Play"}
            </button>
          )}
        </div>
      </div>

      {open && release.embed && (
        <div className="mt-3 border border-[var(--line)]">
          <iframe
            src={release.embed}
            title={release.title + " on Bandcamp"}
            width="100%"
            height={release.embedType === "album" ? 470 : 120}
            loading="lazy"
            style={{ border: 0 }}
            allow="autoplay; encrypted-media"
          />
        </div>
      )}
    </div>
  );
}

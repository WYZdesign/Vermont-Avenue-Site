"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { SectionLabel } from "@/components/SectionLabel";
import { getGalleryImages } from "@/lib/content";
import type { GalleryItem as GalleryItemType } from "@/lib/content";

/**
 * Collections, in display order. Only collections that actually hold
 * images are shown; there is deliberately no "All" bucket, so the
 * archive reads as distinct albums instead of one mixed wall.
 */
const COLLECTIONS: Array<{ label: string; category: GalleryItemType["category"] }> = [
  { label: "Live Events", category: "event" },
  { label: "Studio Shoots", category: "shoot" },
  { label: "Album Covers", category: "cover" },
  { label: "Flyers", category: "flyer" },
  { label: "Brand & Logos", category: "brand" },
  { label: "Social", category: "social" },
  { label: "Merch", category: "merch" },
];

type Category = string;

export function GalleryContent() {
  const allImages = getGalleryImages();
  const collections = COLLECTIONS.map((c) => ({
    ...c,
    count: allImages.filter((img) => img.category === c.category).length,
    cover: allImages.find((img) => img.category === c.category),
  })).filter((c) => c.count > 0);
  const [activeCategory, setActiveCategory] = useState<Category>(
    () => collections[0]?.label || "Live Events"
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItemType | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const activeCollection =
    collections.find((c) => c.label === activeCategory) || collections[0];
  const filteredImages = activeCollection
    ? allImages.filter((img) => img.category === activeCollection.category)
    : [];

  const openLightbox = useCallback((item: GalleryItemType, index: number) => {
    setLightboxItem(item);
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setLightboxItem(null);
    document.body.style.overflow = "";
  }, []);

  const navigateLightbox = useCallback((direction: number) => {
    if (filteredImages.length === 0) return;
    const newIndex = (lightboxIndex + direction + filteredImages.length) % filteredImages.length;
    setLightboxIndex(newIndex);
    setLightboxItem(filteredImages[newIndex]);
  }, [filteredImages, lightboxIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigateLightbox(-1);
      if (e.key === "ArrowRight") navigateLightbox(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, closeLightbox, navigateLightbox]);

  return (
    <>
      <section className="section-tight">
        <div className="wrap">
          <div
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
            role="tablist"
            aria-label="Gallery collections"
          >
            {collections.map((c) => (
              <button
                key={c.label}
                role="tab"
                aria-selected={activeCategory === c.label}
                aria-controls="gallery-panel"
                onClick={() => setActiveCategory(c.label)}
                className={`category-filter group/album min-h-[44px] border text-left transition-all ${
                  activeCategory === c.label
                    ? "border-[var(--color-forest)] ring-2 ring-[var(--color-forest)] ring-offset-2 ring-offset-[var(--color-bone)]"
                    : "border-[var(--line)] hover:border-ink/50"
                }`}
              >
                {c.cover && (
                  <span className="media-tone relative block aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={c.cover.src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-contain object-center"
                    />
                  </span>
                )}
                <span className="block px-3 py-2.5">
                  <span className="block text-[0.66rem] font-semibold uppercase tracking-[0.14em]">
                    {c.label}
                  </span>
                  <span className="mt-0.5 block text-[0.62rem] uppercase tracking-[0.14em] muted">
                    {c.count} {c.count === 1 ? "piece" : "pieces"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="gallery-panel" role="tabpanel" aria-label="Gallery content">
        <div className="wrap">
          <SectionLabel>Photos</SectionLabel>
          <h2 className="h2 mt-5">The archive.</h2>
          <p className="mt-2 text-sm text-[rgba(11,11,11,0.5)]">
            {activeCollection ? activeCollection.label : ""} collection &middot;{" "}
            {filteredImages.length} {filteredImages.length === 1 ? "piece" : "pieces"}
          </p>
          <div
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 reveal-stagger"
            role="list"
            aria-label={`${activeCategory} gallery`}
          >
            {filteredImages.map((item, index) => (
              <div
                key={item.id}
                role="listitem"
                onClick={() => openLightbox(item, index)}
                className="gallery-item media-tone aspect-square cursor-zoom-in border border-[var(--line)]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-contain object-center"
                />
                <div className="gallery-overlay">
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-[0.62rem] uppercase tracking-[0.14em] text-white/70">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredImages.length === 0 && (
            <div className="mt-10 text-center text-[rgba(11,11,11,0.5)]">
              No items in this category yet.
            </div>
          )}
        </div>
      </section>

      {lightboxOpen && lightboxItem && (
        <div
          className="lightbox fixed inset-0 z-50 flex items-center justify-center bg-[rgba(11,11,11,0.96)] p-4 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.title ?? lightboxItem.alt}, ${lightboxItem.category}`}
        >
          <button
            onClick={closeLightbox}
            className="lightbox-close absolute top-4 right-4 z-10 p-2 rounded-full bg-[rgba(11,11,11,0.8)] hover:bg-ink text-white transition-colors"
            aria-label="Close"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
            className="lightbox-nav absolute left-4 z-10 p-4 rounded-full bg-[rgba(11,11,11,0.8)] hover:bg-ink text-white transition-colors hidden sm:block"
            aria-label="Previous"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
            className="lightbox-nav absolute right-4 z-10 p-4 rounded-full bg-[rgba(11,11,11,0.8)] hover:bg-ink text-white transition-colors hidden sm:block"
            aria-label="Next"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <div
            className="lightbox-content relative w-[90vw] h-[90vh] sm:w-[85vw] sm:h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}

      <style jsx>{`
        .masonry {
          column-count: 1;
          column-gap: 1rem;
        }
        @media (min-width: 640px) {
          .masonry { column-count: 2; }
        }
        @media (min-width: 1024px) {
          .masonry { column-count: 3; }
        }
        @media (min-width: 1280px) {
          .masonry { column-count: 4; }
        }
        .masonry-item {
          break-inside: avoid;
          margin-bottom: 1rem;
        }
        .masonry-item > div {
          display: block;
        }
      `}</style>
    </>
  );
}
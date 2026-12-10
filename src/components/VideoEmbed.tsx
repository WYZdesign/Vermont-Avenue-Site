"use client";

export function VideoEmbed({
  id,
  title,
  isPlaylist = false,
}: { id?: string; title: string; isPlaylist?: boolean }) {
  if (!id) {
    return (
      <div className="flex aspect-video w-full items-center justify-center border border-[var(--line)] bg-ink">
        <span className="text-sm text-white/50">Video unavailable</span>
      </div>
    );
  }

  const embedSrc = isPlaylist
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${id}&rel=0&modestbranding=1&color=white`
    : `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&color=white`;

  return (
    <div className="video-embed group relative aspect-video w-full overflow-hidden border border-[var(--line)] bg-ink">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={embedSrc}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

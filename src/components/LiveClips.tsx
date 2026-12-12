import { SectionLabel } from "@/components/SectionLabel";

const clips = [
  {
    src: "/videos/full-band-front-vocal.mp4",
    poster: "/videos/full-band-front-vocal.jpg",
    title: "Full band, front angle",
    description: "Lead vocalist mid-performance, front-facing establishing shot.",
  },
  {
    src: "/videos/full-band-performance.mp4",
    poster: "/videos/full-band-performance.jpg",
    title: "Full band, wide shot",
    description: "Wide studio shot of the full ensemble with the vocal lead front and center.",
  },
  {
    src: "/videos/full-band-rear-angle.mp4",
    poster: "/videos/full-band-rear-angle.jpg",
    title: "Full band, rear angle",
    description: "Camera behind the lead vocalist, a different read on the session.",
  },
  {
    src: "/videos/full-band-candid-moment.mp4",
    poster: "/videos/full-band-candid-moment.jpg",
    title: "Candid moment",
    description: "A loose moment between takes, straight from the room.",
  },
] as const;

export function LiveClips() {
  return (
    <section className="section-tight reveal">
      <div className="wrap">
        <SectionLabel>Live sessions</SectionLabel>
        <h2 className="h2 mt-5">In the room.</h2>
        <p className="mt-3 max-w-2xl text-sm text-[rgba(11,11,11,0.66)]">
          Unedited clips from a full band session at the studio. Front, wide, rear, and
          candid, straight from the room.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 reveal-stagger">
          {clips.map((clip) => (
            <figure key={clip.src} className="border border-[var(--line)] bg-ink">
              <video
                controls
                playsInline
                preload="none"
                poster={clip.poster}
                className="aspect-video w-full"
                aria-label={`${clip.title}: ${clip.description}`}
              >
                <source src={clip.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <figcaption className="flex items-baseline justify-between gap-3 px-4 py-3">
                <span className="text-sm font-semibold text-white">{clip.title}</span>
                <span className="text-[0.58rem] uppercase tracking-[0.16em] text-white/50">
                  Studio session
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

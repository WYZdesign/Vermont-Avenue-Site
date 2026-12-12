import type { Metadata } from "next";
import { PageHero, SectionLabel } from "@/components/SectionLabel";
import { VideoEmbed } from "@/components/VideoEmbed";
import { socialProfiles, site } from "@/lib/content";
import { YOUTUBE_CHANNEL_URL } from "@/lib/youtube";
import { GalleryContent } from "@/app/gallery/GalleryContent";
import { LiveClips } from "@/components/LiveClips";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Media",
  description:
    "Videos, photos, and live footage from Vermont Avenue Records in Los Angeles.",
  alternates: { canonical: "/media" },
};

const ytPlaylistId = "UU5Od8j7DxMtUqbc68WBflQg";

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Media"
        title={
          <>
            The
            <br />
            <span className="serif text-[var(--color-sage)]">archive.</span>
          </>
        }
        intro="Videos, live footage, photos, and the whole visual archive. Watch, scroll, and follow."
      >
        <div className="flex flex-wrap gap-3 text-reveal">
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Subscribe on YouTube
          </a>
          <a
            href={site.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            TikTok
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Instagram
          </a>
        </div>
      </PageHero>

      <section className="section reveal">
        <div className="wrap">
          <SectionLabel>Videos</SectionLabel>
          <h2 className="h2 mt-5">On the channel.</h2>
          <p className="mt-3 text-sm text-[rgba(11,11,11,0.66)]">
            Watch the latest releases, live sessions, and behind-the-scenes footage.
          </p>
          <div className="mt-8 max-w-5xl reveal">
            <VideoEmbed id={ytPlaylistId} title="Vermont Avenue Records — All Videos" isPlaylist />
          </div>
          <p className="mt-4">
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow text-sm"
            >
              Watch more on YouTube
            </a>
          </p>
        </div>
      </section>

      <LiveClips />

      <GalleryContent />

      <section className="section-tight reveal">
        <div className="wrap">
          <SectionLabel>Social</SectionLabel>
          <h2 className="h2 mt-5">Follow the label.</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 reveal-stagger">
            {socialProfiles.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[var(--line)] bg-bone p-5 transition-colors hover:bg-ink hover:text-white"
              >
                <p className="text-[0.58rem] uppercase tracking-[0.18em]">{profile.label}</p>
                <p className="mt-1 text-sm">{profile.handle}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
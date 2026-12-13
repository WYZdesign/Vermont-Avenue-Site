import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, SectionLabel } from "@/components/SectionLabel";
import { about, roster } from "@/lib/content";
import { getContent } from "@/lib/content-db";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vermont Avenue Records is an independent Los Angeles label and collective, created by musicians, for musicians.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const c = await getContent();
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            A label built
            <br />
            <span className="serif text-[var(--color-sage)]">with the community.</span>
          </>
        }
        intro={c["about.intro"]}
      />

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] reveal-stagger">
          {/* Source is square (700x700); a square container means
              object-cover crops nothing and nobody sits too low. */}
          <div className="duotone relative aspect-square w-full border border-[var(--line)]">
            <Image
              src={c["about.story.image"]}
              alt="Vermont Avenue Records collective"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
          </div>
          <div>
            <SectionLabel>The story</SectionLabel>
            <h2 className="h2 mt-5">
              Records first.
              <br />
              <span className="serif text-forest">People always.</span>
            </h2>
            <div className="mt-6 space-y-5 text-[rgba(11,11,11,0.72)] reveal-stagger">
              <p>{c["about.body.1"]}</p>
              <p>{c["about.body.2"]}</p>
              <p>{c["about.founder"]}</p>
            </div>
            <Link href="/book" className="btn mt-8 reveal">
              Work with us
            </Link>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap reveal">
          <SectionLabel>The roster</SectionLabel>
          <h2 className="h2 mt-5">
            Five names
            <br />
            <span className="serif text-forest">on the records.</span>
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2 reveal-stagger">
            {roster.map((artist) => (
              <div key={artist.name} className="border-t border-[var(--line)] pt-5">
                <h3 className="h3">
                  <a href={artist.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:underline">
                    {artist.name}
                  </a>
                </h3>
                <p className="mt-1 text-[0.64rem] uppercase tracking-[0.14em] muted">{artist.genre}</p>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-[rgba(11,11,11,0.72)]">
                  {artist.blurb}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6">
                  <a
                    href={artist.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow inline-flex min-h-[44px] items-center text-[0.68rem]"
                  >
                    Listen on Bandcamp
                  </a>
                  {artist.instagram && (
                    <a
                      href={artist.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-arrow inline-flex min-h-[44px] items-center text-[0.68rem]"
                    >
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight border-y border-[var(--line)] bg-[var(--color-paper)]">
        <div className="wrap grid gap-12 md:grid-cols-2 reveal-stagger reveal">
          <div>
            <SectionLabel>The collective</SectionLabel>
            <h2 className="h3 mt-4">The players.</h2>
            <ul className="mt-6 space-y-2.5 text-sm text-[rgba(11,11,11,0.72)] reveal-stagger">
              {about.credits.map((credit) => (
                <li key={credit} className="border-b border-[var(--line-soft)] pb-2.5">
                  {credit}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionLabel>Where we record</SectionLabel>
            <ul className="mt-6 space-y-2.5 text-sm text-[rgba(11,11,11,0.72)] reveal-stagger">
              {about.studios.map((studio) => (
                <li key={studio} className="border-b border-[var(--line-soft)] pb-2.5">
                  {studio}
                </li>
              ))}
            </ul>
            <div className="mt-10 reveal">
              <SectionLabel>The mission</SectionLabel>
              <p className="mt-4 text-sm leading-relaxed text-[rgba(11,11,11,0.72)]">
                {c["about.mission"]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap flex flex-col items-start justify-between gap-8 border border-[var(--line)] bg-[var(--color-paper)] p-8 md:flex-row md:items-center md:p-12 reveal">
          <div>
            <SectionLabel>Work with us</SectionLabel>
            <h2 className="h2 mt-4">
              Put a band
              <br />
              <span className="serif text-forest">in the room.</span>
            </h2>
          </div>
          <Link href="/book" className="btn">
            Start a booking
          </Link>
        </div>
      </section>
    </>
  );
}

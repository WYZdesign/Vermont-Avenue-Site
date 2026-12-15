import Image from "next/image";
import Link from "next/link";
import { priceLabel, type Act } from "@/lib/content";

export function ActCard({ act, layout = "standard" }: { act: Act; layout?: "standard" | "wide" }) {
  const aspect =
    act.imageAspect === "video" ? "aspect-video" : "aspect-square";

  if (layout === "wide") {
    // Full-width stacked card for the two flagship acts. Both sources are
    // square, so the square image box crops nothing at any width.
    return (
      <Link href={"/services/" + act.slug} className="group card flex flex-col sm:flex-row">
        <div className={"duotone relative w-full shrink-0 sm:w-72 lg:w-80 " + aspect}>
          <Image
            src={act.image}
            alt={act.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 320px"
            className="object-cover object-center"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] card-muted">
            {act.eyebrow}
          </span>
          <h3 className="h3 mt-2">{act.name}</h3>
          <p className="mt-2 max-w-xl text-sm card-muted">{act.tagline}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed card-muted">{act.description}</p>
          <span className="mt-auto pt-5 text-[0.64rem] font-semibold uppercase tracking-[0.16em]">
            {priceLabel(act)}
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={"/services/" + act.slug} className="group card flex flex-col">
      {/* Container aspect matches the source pixels exactly (square
          portraits / album art, 16:9 video frames), so object-cover
          never crops a head, hat, or hand. */}
      <div className={"duotone relative w-full " + aspect}>
        <Image
          src={act.image}
          alt={act.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] card-muted">
          {act.eyebrow}
        </span>
        <h3 className="h3 mt-2">{act.name}</h3>
        <p className="mt-2 text-sm card-muted">{act.tagline}</p>
        <span className="mt-auto pt-5 text-[0.64rem] font-semibold uppercase tracking-[0.16em]">
          {priceLabel(act)}
        </span>
      </div>
    </Link>
  );
}

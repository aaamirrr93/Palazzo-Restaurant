import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { MediaReveal } from "@/components/shared/MediaReveal";

export function Kitchen() {
  return (
    <section className="relative isolate min-h-[640px] overflow-hidden bg-ink">
      <Image
        src="/images/home/kitchen.jpg"
        alt="Chef plating a dish under the pass lamp in the Palazzo kitchen"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="shell relative flex min-h-[640px] flex-col justify-between gap-16 py-20 md:py-24">
        <div className="ml-auto hidden w-[260px] md:block">
          <MediaReveal className="relative aspect-square overflow-hidden rounded-sm">
            <Image
              src="/images/menu/truffle.jpg"
              alt="Black truffle shaved over handmade pasta"
              fill
              sizes="260px"
              className="object-cover"
            />
          </MediaReveal>
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-cream/60">
            Black truffle, in season until March
          </p>
        </div>

        <Reveal className="max-w-[620px]">
          <p className="eyebrow">The kitchen</p>
          <h2 className="mt-5 font-serif text-[clamp(2.25rem,3.93vw,3.5rem)] leading-[1.05] tracking-[-0.01em] text-cream">
            We cook what the market brings in <em>that morning.</em>
          </h2>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-cream/70">
            Marin Aubert and a kitchen of nine, behind an open pass on Rue de
            Bretagne.
          </p>
          <Link
            href="/the-room"
            className="mt-7 inline-flex items-center gap-2 text-sm text-cream/85 transition-colors hover:text-cream"
          >
            Meet the kitchen
            <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

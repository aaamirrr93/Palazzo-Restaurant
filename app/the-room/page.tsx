import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { MediaReveal } from "@/components/shared/MediaReveal";

export const metadata: Metadata = {
  title: "The Room — Our Story, Chef and Growers | Palazzo Paris",
  description:
    "Twelve tables, a walnut counter and an open kitchen on Rue de Bretagne. Chef Marin Aubert has cooked here since 2014 with eleven farms, boats and growers.",
};

const TIMELINE = [
  { year: "2014", title: "Six tables on Rue de Bretagne" },
  { year: "2017", title: "A first star, and a second sitting" },
  { year: "2021", title: "The Cellar Room opens downstairs" },
  { year: "2026", title: "One menu, eight courses, all year" },
];

const SUPPLIERS = [
  { name: "Ferme des Quatre Vents", category: "Vegetables", place: "Normandy" },
  { name: "Maison Laurent", category: "Black truffles", place: "Périgord" },
  { name: "Le Guilvinec boats", category: "Langoustine", place: "Brittany" },
  { name: "Élevage Duret", category: "Ducks", place: "Vendée" },
];

export default function TheRoomPage() {
  return (
    <>
      <PageHero
        eyebrow="The room"
        title={
          <>
            The <em className="text-gold">room</em>
          </>
        }
        intro="Twelve tables, one walnut counter and a kitchen you can see from every seat."
        image="/images/home/dining-room.jpg"
        imageAlt="The dining room through the front window at night"
      />

      <section className="bg-ink py-20 md:py-28">
        <div className="shell grid gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <MediaReveal className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/images/shared/chef-marin.jpg"
                alt="Chef Marin Aubert"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </MediaReveal>
          </Reveal>
          <Reveal delay={100} className="md:pt-10">
            <p className="eyebrow">Since 2014</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-cream">
              Marin opened with six tables and a menu written each morning.{" "}
              <em>It still is.</em>
            </h2>
            <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-cream/65">
              He trained in Lyon and Tokyo, then came home to cook from a small
              circle of farms, boats and growers. The room has grown; the idea
              has not.
            </p>
            <p className="mt-5 font-serif text-2xl italic text-cream">
              Marin Aubert
            </p>
            <p className="text-sm text-cream/50">Chef and owner</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-cream/10 bg-[#1a1b1e] py-20 md:py-28">
        <div className="shell">
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] text-cream">
            Since <em>2014</em>
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((entry) => (
              <div key={entry.year} className="bg-[#1a1b1e] p-7 md:p-8">
                <span className="font-serif text-3xl italic text-gold">
                  {entry.year}
                </span>
                <p className="mt-4 max-w-[18ch] text-sm leading-relaxed text-cream/70">
                  {entry.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-tight text-cream">
              Who we <em>cook with</em>
            </h2>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-cream/60">
              Eleven farms, boats and growers, most within a day’s drive of
              Paris.
            </p>
            <MediaReveal className="relative mt-10 aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/images/home/kitchen.jpg"
                alt="Chef plating a dish under the pass lamp in the Palazzo kitchen"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </MediaReveal>
          </div>
          <ul className="self-start border-t border-cream/12">
            {SUPPLIERS.map((supplier) => (
              <li
                key={supplier.name}
                className="flex flex-wrap items-baseline justify-between gap-3 border-b border-cream/12 py-6"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-cream/35">
                    {supplier.category} · {supplier.place}
                  </p>
                  <p className="mt-2 font-serif text-2xl text-cream/90">
                    {supplier.name}
                  </p>
                </div>
                <span className="text-xs text-cream/30">
                  {supplier.place}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-[#1a1b1e] py-24">
        <div className="shell text-center">
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-cream">
            Come and see it <em>lit</em>
          </h2>
          <Link href="/reservations" className="btn btn-solid mt-8">
            Book a table
          </Link>
        </div>
      </section>
    </>
  );
}

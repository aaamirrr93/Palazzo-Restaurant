import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { MediaReveal } from "@/components/shared/MediaReveal";
import { ALLERGENS, COURSES, GLASS_WINES } from "@/constants/menu";
import { BOOKING } from "@/constants/restaurant";

export const metadata: Metadata = {
  title: "The Menu — Eight-Course Tasting Menu | Palazzo Paris",
  description:
    "Eight seasonal courses for €145, with a €95 wine pairing or a €65 alcohol-free pairing. The menu follows the market and changes with the season.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Tuesday to Saturday, from 19:00"
        title={
          <>
            The <em className="text-gold">menu</em>
          </>
        }
        intro="One menu of eight courses, served Tuesday to Saturday from 19:00. It follows the market, so a course can change on the day."
        image="/images/menu/course-05.jpg"
        imageAlt="Agnolotti with sage and aged parmesan"
      >
        <div className="flex flex-wrap gap-3">
          <a href="#tasting" className="btn btn-solid">
            Tasting menu
          </a>
          <a href="#pairings" className="btn btn-outline">
            Pairings
          </a>
          <a href="#allergens" className="btn btn-outline">
            Allergens
          </a>
        </div>
      </PageHero>

      <section className="bg-ink py-20 md:py-28">
        <div className="shell">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="font-serif text-3xl text-cream md:text-4xl">
              Eight <em>courses</em>
            </h2>
            <p className="hidden text-xs uppercase tracking-[0.18em] text-cream/40 sm:block">
              €{BOOKING.menuPrice} per guest
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {COURSES.map((course, index) => (
              <Reveal key={course.id} delay={(index % 2) * 80}>
                <article className="group">
                  <MediaReveal className="relative aspect-[16/11] overflow-hidden rounded-sm bg-[#1a1b1e]">
                    <Image
                      src={course.image}
                      alt={course.name}
                      fill
                      sizes="(min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </MediaReveal>
                  <div className="mt-5 flex items-baseline gap-4">
                    <span className="font-serif text-sm italic text-gold">
                      {course.numeral}
                    </span>
                    <h3 className="font-serif text-2xl leading-snug text-cream">
                      {course.name}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-cream/60">
                    {course.description}
                  </p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-cream/35">
                    Paired with {course.pairing}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="tasting" className="border-y border-cream/10 bg-[#1a1b1e] py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow">Tasting menu</p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-cream">
              €{BOOKING.menuPrice} <em>per guest</em>
            </h2>
            <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-cream/65">
              Eight courses, bread and butter from our bakery, petits fours.
              The whole table dines together, at one seating.
            </p>
            <Link href="/reservations" className="btn btn-solid mt-8">
              Book the tasting menu
            </Link>
          </div>

          <div id="pairings" className="space-y-4">
            <div className="rounded-sm border border-cream/15 p-6 md:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl text-cream">Wine pairing</h3>
                <span className="text-sm text-cream/60">
                  + €{BOOKING.pairingPrice}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-cream/60">
                Six glasses chosen by Léa, our sommelier, poured with each
                course.
              </p>
              <p className="mt-3 text-xs text-cream/35">
                Menu and pairing together: €
                {BOOKING.menuPrice + BOOKING.pairingPrice}
              </p>
            </div>
            <div className="rounded-sm border border-cream/15 p-6 md:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl text-cream">
                  Pairing without alcohol
                </h3>
                <span className="text-sm text-cream/60">
                  + €{BOOKING.pairingFreePrice}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-cream/60">
                Ferments, teas and pressed juices made in the kitchen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="allergens" className="bg-ink py-20 md:py-28">
        <div className="shell grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <div>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-tight text-cream">
              Allergies <em>and diets</em>
            </h2>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-cream/60">
              Tell us when you book. Every course can be made vegetarian, and
              most without gluten or dairy.
            </p>
          </div>
          <div className="flex flex-wrap content-start gap-2">
            {ALLERGENS.map((item) => (
              <span
                key={item}
                className="rounded-full border border-cream/20 px-4 py-2 text-xs text-cream/65"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-[#1a1b1e] py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <div>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] text-cream">
              By <em>the glass</em>
            </h2>
            <ul className="mt-8 border-t border-cream/12">
              {GLASS_WINES.map((wine) => (
                <li
                  key={wine.name}
                  className="flex items-baseline justify-between gap-6 border-b border-cream/12 py-4"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-cream/35">
                      {wine.category}
                    </p>
                    <p className="mt-1 font-serif text-lg text-cream/90">
                      {wine.name}
                    </p>
                  </div>
                  <span className="text-sm text-cream/60">€{wine.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-16">
            <blockquote className="border-l border-gold/50 pl-6">
              <p className="font-serif text-2xl italic leading-snug text-cream/90">
                “I look for wines that taste of a place and leave room for the
                food.”
              </p>
              <footer className="mt-4 text-xs uppercase tracking-[0.16em] text-cream/45">
                Léa Varenne, sommelier
              </footer>
            </blockquote>
            <a
              href="mailto:hello@palazzo.restaurant?subject=Full%20wine%20list"
              className="mt-8 inline-flex text-sm text-cream/75 underline-offset-4 hover:underline"
            >
              Ask for the full wine list
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

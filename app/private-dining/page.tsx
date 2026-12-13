import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { EnquiryForm } from "@/features/private-dining/components/EnquiryForm";
import { RESTAURANT } from "@/constants/restaurant";

export const metadata: Metadata = {
  title: "Private Dining in Paris — The Cellar Room | Palazzo",
  description:
    "Book the Cellar Room for 6 to 14 guests at one long walnut table beneath a wall of wine. Tasting menu, feast or lunch, with its own entrance on Rue Charlot.",
};

const MENUS = [
  {
    title: "The tasting menu",
    price: "€145 per guest",
    text: "Eight courses, served to the whole table at once.",
  },
  {
    title: "The feast",
    price: "€110 per guest",
    text: "Large plates passed down the table, family style.",
  },
  {
    title: "Lunch in the cellar",
    price: "€85 per guest",
    text: "Four courses, Friday and Saturday from 12:30.",
  },
];

export default function PrivateDiningPage() {
  return (
    <>
      <PageHero
        eyebrow="Private dining"
        title={
          <>
            The <em className="text-gold">Cellar</em> Room
          </>
        }
        intro="A private room under the restaurant, with one long walnut table and a wall of wine."
        image="/images/home/cellar-room.jpg"
        imageAlt="The Cellar Room, a long candlelit table beside a wall of wine"
      >
        <a href="#enquire" className="btn btn-solid">
          Enquire about a date
        </a>
      </PageHero>

      <section className="bg-ink py-16 md:py-20">
        <div className="shell grid gap-px overflow-hidden rounded-sm bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: "6 to 14", label: "guests at one table" },
            { value: "€1,800", label: "minimum spend for dinner" },
            { value: "3 menus", label: "or one written for you" },
            { value: "Rue Charlot", label: "own entrance" },
          ].map((item) => (
            <div key={item.label} className="bg-ink p-7">
              <p className="font-serif text-2xl text-cream">{item.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-cream/40">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-cream/10 bg-[#1a1b1e] py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-tight text-cream">
              One table, <em>or two</em>
            </h2>
            <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-cream/65">
              Seat everyone together, or split the table in two and start with a
              standing aperitif by the wine wall.
            </p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { title: "One table", value: "14" },
              { title: "Two tables", value: "8 + 6" },
              { title: "Standing", value: "24" },
              { title: "Wine wall", value: "Entrance" },
            ].map((item) => (
              <div key={item.title} className="border-t border-cream/15 pt-4">
                <p className="text-xs uppercase tracking-[0.16em] text-cream/40">
                  {item.title}
                </p>
                <p className="mt-2 font-serif text-3xl text-cream">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 md:py-28">
        <div className="shell">
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] text-cream">
            Three ways <em>to dine</em>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {MENUS.map((menu) => (
              <div
                key={menu.title}
                className="rounded-sm border border-cream/15 p-7"
              >
                <h3 className="font-serif text-2xl text-cream">{menu.title}</h3>
                <p className="mt-2 text-sm text-gold">{menu.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-cream/60">
                  {menu.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="border-t border-cream/10 bg-[#1a1b1e] py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <p className="eyebrow">Enquiries</p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-tight text-cream">
              Tell us about <em>the evening</em>
            </h2>
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-cream/60">
              Camille plans every private dinner and replies within a day. You
              can also write to{" "}
              <a
                href={`mailto:${RESTAURANT.eventsEmail}`}
                className="link-underline text-cream/85"
              >
                {RESTAURANT.eventsEmail}
              </a>
              .
            </p>
            <div className="mt-8 border-t border-cream/12 pt-6 text-sm text-cream/50">
              <p>Own entrance on Rue Charlot.</p>
              <p className="mt-1">Lunch or dinner, Tuesday to Saturday.</p>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <section className="bg-ink py-16 text-center">
        <p className="text-sm text-cream/50">
          Six or more in the main room?{" "}
          <Link href="/reservations" className="link-underline text-cream/85">
            Book a table
          </Link>
        </p>
      </section>
    </>
  );
}

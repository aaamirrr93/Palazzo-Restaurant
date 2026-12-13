import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { BookingWidget } from "@/components/shared/BookingWidget";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { RESTAURANT } from "@/constants/restaurant";

export const metadata: Metadata = {
  title: "Book a Table — Reservations | Palazzo Paris",
  description:
    "Reserve a table at Palazzo on Rue de Bretagne, Paris. Tables open 60 days ahead at noon, Tuesday to Saturday. For six or more, write to us.",
};

const NOTES = [
  {
    title: "Changes and cancellations",
    text: "Free up to 48 hours before. After that, €50 per guest.",
  },
  {
    title: "Allergies and diets",
    text: "Tell us when you book. Every course has a vegetarian version.",
  },
  {
    title: "What to wear",
    text: "No dress code. Come as you are, the room is warm.",
  },
  {
    title: "Children",
    text: "Welcome from age ten, with a shorter menu at half price.",
  },
];

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reservations"
        title={
          <>
            Book <em className="text-gold">a table</em>
          </>
        }
        intro="Tables open 60 days ahead, at noon. We hold two tables each night for walk-ins at the counter."
      />

      <section className="bg-ink pb-20">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_420px] lg:items-start lg:gap-20">
          <div>
            <Reveal>
              <div className="border-t border-cream/12 pt-8">
                <p className="eyebrow">Bookings through</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Resy", "Tock", "OpenTable", "SevenRooms", "Email"].map(
                    (provider) => (
                      <a
                        key={provider}
                        href={
                          provider === "Email"
                            ? `mailto:${RESTAURANT.email}`
                            : RESTAURANT.resy
                        }
                        target={provider === "Email" ? undefined : "_blank"}
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 px-4 py-2 text-xs text-cream/70 transition-colors hover:border-cream/60 hover:text-cream"
                      >
                        {provider}
                        <ArrowUpRight className="size-3" />
                      </a>
                    ),
                  )}
                </div>
                <p className="mt-5 max-w-[50ch] text-sm leading-relaxed text-cream/50">
                  Palazzo uses Resy as its main calendar. The other providers
                  list remaining tables. For six or more, write to us and we
                  will set the Cellar Room.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-14 grid gap-px overflow-hidden rounded-sm bg-cream/10 sm:grid-cols-2">
                {NOTES.map((note) => (
                  <div key={note.title} className="bg-ink p-6">
                    <h2 className="font-serif text-xl text-cream">
                      {note.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-cream/55">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:sticky lg:top-28">
            <BookingWidget withHeading />
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-[#1a1b1e] py-20 md:py-24">
        <div className="shell grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] text-cream">
              Find <em>us</em>
            </h2>
            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-cream/60">
              {RESTAURANT.addressLine}, {RESTAURANT.cityLine}. Métro Filles du
              Calvaire or Temple, five minutes on foot.
            </p>
            <a
              href={RESTAURANT.directions}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline mt-6"
            >
              Get directions
              <ArrowUpRight className="size-4" />
            </a>
          </div>
          <dl className="self-start border-t border-cream/12">
            {RESTAURANT.hours.map((entry) => (
              <div
                key={entry.days}
                className="flex items-baseline justify-between gap-6 border-b border-cream/12 py-4 text-sm"
              >
                <dt className="text-cream/50">{entry.days}</dt>
                <dd className="text-right text-cream/80">{entry.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

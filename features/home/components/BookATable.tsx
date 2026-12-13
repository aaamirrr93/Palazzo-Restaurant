import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { RevealWords } from "@/components/shared/RevealWords";
import { BookingWidget } from "@/components/shared/BookingWidget";

export function BookATable() {
  return (
    <section className="bg-[#1a1b1e] py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_460px] lg:items-start lg:gap-24">
        <Reveal>
          <p className="eyebrow">Reservations</p>
          <RevealWords
            as="h2"
            className="mt-4 font-serif text-[clamp(3.5rem,8.42vw,7.5rem)] leading-[0.95] tracking-[-0.02em] text-cream"
            parts={[{ text: "Book" }, { text: "a table", em: true }]}
          />
          <p className="mt-6 max-w-[40ch] text-[15px] leading-relaxed text-cream/70">
            Tables open 60 days ahead, at noon. For six or more, write to us and
            we will set the Cellar Room.
          </p>
          <div className="mt-10 hidden space-y-3 border-t border-cream/12 pt-8 text-sm text-cream/60 md:block">
            <p>Two seats at the counter are held each night for walk-ins.</p>
            <p>
              Cancellations are free up to 48 hours before.{" "}
              <Link href="/reservations" className="link-underline text-cream/85">
                Good to know
              </Link>
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <BookingWidget withHeading />
        </Reveal>
      </div>
    </section>
  );
}

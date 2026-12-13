"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BOOKING } from "@/constants/restaurant";
import { COURSES } from "@/constants/menu";
import { RevealWords } from "@/components/shared/RevealWords";

export function Tonight() {
  const [active, setActive] = useState(3);
  const [pairing, setPairing] = useState(true);
  const course = COURSES[active];
  const total = pairing
    ? BOOKING.menuPrice + BOOKING.pairingPrice
    : BOOKING.menuPrice;

  return (
    <section className="bg-[#1a1b1e] py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[420px_1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <RevealWords
            as="h2"
            text="Tonight"
            className="font-serif text-[clamp(3.4rem,7.9vw,7rem)] leading-[0.95] tracking-[-0.02em] text-cream"
          />
          <p className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-cream/70">
            Eight courses at one seating, from {BOOKING.turn}. The menu changes
            with the market, so it may differ on the night.
          </p>

          <div className="mt-8 flex items-baseline gap-2">
            <span className="font-serif text-4xl text-cream">
              €{BOOKING.menuPrice}
            </span>
            <span className="text-sm text-cream/50">per guest</span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPairing((value) => !value)}
              aria-pressed={pairing}
              className="flex items-center gap-2.5 text-[13px] text-cream/80"
            >
              <span
                className={`relative flex h-6 w-11 items-center rounded-full border transition-colors ${
                  pairing
                    ? "border-gold bg-gold"
                    : "border-cream/40 bg-cream/15"
                }`}
              >
                <span
                  className={`absolute size-4 rounded-full bg-cream transition-transform ${
                    pairing ? "translate-x-[22px]" : "translate-x-[3px]"
                  }`}
                />
              </span>
              Wine pairing
            </button>
            <span className="text-[13px] text-cream/50">
              + €{BOOKING.pairingPrice} · €{total} total
            </span>
          </div>

          <Link href="/reservations" className="btn btn-solid mt-7">
            Book the tasting menu
          </Link>

          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-sm lg:block">
            {COURSES.map((item, index) => (
              <Image
                key={item.id}
                src={item.image}
                alt={item.name}
                fill
                sizes="420px"
                className={`object-cover transition-opacity duration-500 ${
                  index === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
              <p className="font-serif text-lg italic text-cream">
                {course.name}
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-sm lg:hidden">
            {COURSES.map((item, index) => (
              <Image
                key={item.id}
                src={item.image}
                alt={item.name}
                fill
                sizes="100vw"
                className={`object-cover transition-opacity duration-500 ${
                  index === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          <ul className="border-t border-cream/12">
            {COURSES.map((item, index) => {
              const isActive = index === active;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    aria-pressed={isActive}
                    className="group flex w-full items-start gap-5 border-b border-cream/12 py-5 text-left transition-colors md:gap-8 md:py-6"
                  >
                    <span
                      className={`mt-2 w-8 shrink-0 font-serif text-sm italic transition-colors md:mt-3 ${
                        isActive ? "text-gold" : "text-cream/35"
                      }`}
                    >
                      {item.numeral}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-serif text-[clamp(1.25rem,2.2vw,1.9rem)] leading-snug transition-colors ${
                          isActive ? "text-cream" : "text-cream/65"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span className="mt-1 block text-[13px] text-cream/45">
                        Paired with {item.pairing}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

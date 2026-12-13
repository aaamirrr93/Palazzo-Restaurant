"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BOOKING, RESTAURANT } from "@/constants/restaurant";

interface DayOption {
  iso: string;
  weekday: string;
  day: string;
  closed: boolean;
}

function makeDays(): DayOption[] {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
  });
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index + 1);
    const parts = formatter.formatToParts(date);
    const weekday = parts.find((part) => part.type === "weekday")?.value ?? "";
    const day = parts.find((part) => part.type === "day")?.value ?? "";
    return {
      iso: date.toISOString().slice(0, 10),
      weekday,
      day,
      closed: weekday === "Sun" || weekday === "Mon",
    };
  });
}

export function BookingWidget({ withHeading = false }: { withHeading?: boolean }) {
  const [days, setDays] = useState<DayOption[]>([]);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>("19:30");

  useEffect(() => {
    const options = makeDays();
    // Dates depend on the visitor's clock, so they are computed after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDays(options);
    setDate(options.find((option) => !option.closed)?.iso ?? null);
  }, []);

  const selected = useMemo(
    () => days.find((option) => option.iso === date) ?? null,
    [days, date],
  );

  const summaryDate = selected
    ? new Date(`${selected.iso}T12:00:00`).toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "the next open evening";

  const resyHref = `${RESTAURANT.resy}?date=${date ?? ""}&seats=${guests}`;

  return (
    <div className="rounded-sm border border-cream/15 bg-[#17181b] p-6 md:p-8">
      {withHeading ? (
        <div className="mb-6">
          <p className="eyebrow">Reservations</p>
          <h2 className="mt-3 font-serif text-3xl text-cream">Find a table</h2>
        </div>
      ) : null}

      <div>
        <p className="eyebrow">Guests</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setGuests(count)}
              aria-pressed={guests === count}
              className={`flex size-9 items-center justify-center rounded-full border text-sm transition-colors ${
                guests === count
                  ? "border-cream bg-cream text-ink"
                  : "border-cream/25 text-cream/75 hover:border-cream/60"
              }`}
            >
              {count}
            </button>
          ))}
          <a
            href={`mailto:${RESTAURANT.email}?subject=Table%20for%20seven%20or%20more`}
            className={`flex h-9 items-center justify-center rounded-full border px-3 text-sm transition-colors ${
              guests > 6
                ? "border-cream bg-cream text-ink"
                : "border-cream/25 text-cream/75 hover:border-cream/60"
            }`}
            onClick={() => setGuests(7)}
          >
            7+
          </a>
        </div>
      </div>

      <div className="mt-6">
        <p className="eyebrow">Date</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {days.length === 0
            ? Array.from({ length: 7 }).map((_, index) => (
                <div
                  key={index}
                  className="h-14 rounded-sm border border-cream/10"
                />
              ))
            : days.map((option) => (
                <button
                  key={option.iso}
                  type="button"
                  disabled={option.closed}
                  onClick={() => setDate(option.iso)}
                  aria-pressed={date === option.iso}
                  className={`flex h-14 flex-col items-center justify-center rounded-sm border text-xs transition-colors ${
                    option.closed
                      ? "cursor-not-allowed border-cream/5 text-cream/20"
                      : date === option.iso
                        ? "border-cream bg-cream text-ink"
                        : "border-cream/20 text-cream/75 hover:border-cream/50"
                  }`}
                >
                  <span className="uppercase tracking-wide">
                    {option.weekday}
                  </span>
                  <span className="mt-1 text-sm">{option.day}</span>
                </button>
              ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="eyebrow">Time</p>
        <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {BOOKING.times.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setTime(slot)}
              aria-pressed={time === slot}
              className={`h-10 rounded-sm border text-xs transition-colors ${
                time === slot
                  ? "border-cream bg-cream text-ink"
                  : "border-cream/20 text-cream/75 hover:border-cream/50"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 border-t border-cream/12 pt-6">
        <p className="text-sm text-cream/75">
          {guests} {guests === 1 ? "guest" : "guests"} at {time ?? "19:30"} on{" "}
          {summaryDate}. Reservations through Resy.
        </p>
        <a
          href={resyHref}
          target="_blank"
          rel="noreferrer"
          className="btn btn-solid mt-4 w-full"
        >
          Find a table
          <ArrowUpRight className="size-4" />
        </a>
        <p className="mt-3 text-xs leading-relaxed text-cream/40">
          Tables open {BOOKING.openAheadDays} days ahead, at noon. For six or
          more, write to {RESTAURANT.email}.
        </p>
      </div>
    </div>
  );
}

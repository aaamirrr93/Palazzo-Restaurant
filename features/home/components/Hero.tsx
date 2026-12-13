"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { BOOKING } from "@/constants/restaurant";
import { COURSES } from "@/constants/menu";

const STEP = 360 / COURSES.length;
const RADIUS = 28.5;

function platePosition(index: number) {
  const angle = (index * STEP - 90) * (Math.PI / 180);
  return {
    left: `${50 + RADIUS * Math.cos(angle)}%`,
    top: `${50 + RADIUS * Math.sin(angle)}%`,
  };
}

export function Hero() {
  const [rotation, setRotation] = useState(0);
  const [pairing, setPairing] = useState(false);
  const drag = useRef({
    active: false,
    startX: 0,
    startRotation: 0,
    lastX: 0,
    velocity: 0,
  });
  const frame = useRef<number | null>(null);

  const activeIndex =
    ((Math.round((90 - rotation) / STEP) % COURSES.length) +
      COURSES.length) %
    COURSES.length;
  const course = COURSES[activeIndex];
  const price = pairing
    ? BOOKING.menuPrice + BOOKING.pairingPrice
    : BOOKING.menuPrice;

  const stopInertia = useCallback(() => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
  }, []);

  const startInertia = useCallback(() => {
    const tick = () => {
      drag.current.velocity *= 0.94;
      if (Math.abs(drag.current.velocity) < 0.08) {
        frame.current = null;
        return;
      }
      setRotation((value) => value + drag.current.velocity);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => stopInertia, [stopInertia]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    stopInertia();
    drag.current.active = true;
    drag.current.startX = event.clientX;
    drag.current.startRotation = rotation;
    drag.current.lastX = event.clientX;
    drag.current.velocity = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const delta = event.clientX - drag.current.lastX;
    drag.current.lastX = event.clientX;
    drag.current.velocity = delta * 0.28;
    const next =
      drag.current.startRotation + (event.clientX - drag.current.startX) * 0.28;
    setRotation(next);
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    startInertia();
  };

  return (
    <section className="relative overflow-hidden bg-ink">
      <Image
        src="/images/shared/dark-linen.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-center pb-16 pt-28 md:pb-12 md:pt-24 lg:pb-44">
        <div className="relative z-10 max-w-[560px]">
          <div
            className="hero-in flex items-center gap-4"
            style={{ animationDelay: "60ms" }}
          >
            <span className="text-[11px] uppercase tracking-[0.16em] text-cream/60">
              Course {activeIndex + 1} of {COURSES.length}
            </span>
            <span className="flex items-center gap-1.5" aria-hidden="true">
              {COURSES.map((item, index) => (
                <span
                  key={item.id}
                  className={`h-px transition-all duration-300 ${
                    index === activeIndex
                      ? "w-5 bg-gold"
                      : "w-2.5 bg-cream/25"
                  }`}
                />
              ))}
            </span>
          </div>

          <div className="hero-in" style={{ animationDelay: "150ms" }}>
            <h1
              key={course.id}
              className="swap-in mt-4 max-w-[560px] font-serif text-[clamp(2.9rem,5.3vw,4.75rem)] leading-[0.98] tracking-[-0.02em] text-cream"
            >
              {course.name}
            </h1>
          </div>
          <div className="hero-in" style={{ animationDelay: "260ms" }}>
            <p
              key={course.id}
              className="swap-in mt-5 max-w-[420px] text-[17px] leading-[1.55] text-cream/75"
            >
              {course.description}
            </p>
          </div>

          <div
            className="hero-in mt-6 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "360ms" }}
          >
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
            <Link href="/reservations" className="btn btn-outline">
              Book the tasting menu
            </Link>
            <span className="text-[13px] text-cream/50">
              {pairing ? `€${price}` : `€${price} per guest`}
            </span>
          </div>
        </div>

        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative z-0 mx-auto mt-14 aspect-square w-full max-w-[520px] cursor-grab touch-none select-none active:cursor-grabbing lg:absolute lg:left-[37.5vw] lg:top-[54%] lg:mt-0 lg:w-[102vw] lg:max-w-none lg:-translate-y-1/2"
          aria-label="Dining table. Drag left or right to turn it."
          role="img"
        >
          <div className="hero-table-in absolute inset-0">
            <div
              className="absolute inset-0"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              <Image
                src="/images/home/hero-table.png"
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 70vw, 90vw"
                className="object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
              />
              {COURSES.map((item, index) => (
                <div
                  key={item.id}
                  className="absolute aspect-square w-[26%] -translate-x-1/2 -translate-y-1/2"
                  style={platePosition(index)}
                >
                  <div
                    className="hero-plate relative size-full overflow-hidden rounded-full shadow-[0_18px_40px_rgba(0,0,0,0.5)] ring-1 ring-black/30"
                    style={{ animationDelay: `${700 + index * 80}ms` }}
                  >
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 15vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="hero-in absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 lg:left-0 lg:right-auto lg:block lg:translate-x-0"
          style={{ animationDelay: "900ms" }}
        >
          <div className="flex items-center gap-2 rounded-full border border-cream/25 px-4 py-2 text-[12px] text-cream/70">
            <RotateCcw className="size-3.5" />
            Drag the table to turn it
          </div>
        </div>
      </div>
    </section>
  );
}

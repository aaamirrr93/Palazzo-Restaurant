"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export function FoggedWindow() {
  const surface = useRef<HTMLDivElement | null>(null);

  const update = (clientX: number, clientY: number) => {
    const node = surface.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    node.style.setProperty("--wipe-x", `${x}%`);
    node.style.setProperty("--wipe-y", `${y}%`);
  };

  return (
    <section className="relative bg-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          ref={surface}
          onPointerMove={(event) => update(event.clientX, event.clientY)}
          onPointerDown={(event) => update(event.clientX, event.clientY)}
          className="absolute inset-0 touch-none"
          style={
            {
              "--wipe-x": "50%",
              "--wipe-y": "50%",
            } as React.CSSProperties
          }
        >
          <Image
            src="/images/home/dining-room.jpg"
            alt="The dining room through the front window at night"
            fill
            sizes="100vw"
            className="scale-105 object-cover"
          />
          <div className="absolute inset-0 bg-ink/20" />

          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "url(/images/home/dining-room.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(18px) saturate(0.75) brightness(0.7)",
              transform: "scale(1.08)",
            }}
          />
          <div className="absolute inset-0 bg-[#101012]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />

          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage:
                "radial-gradient(circle 170px at var(--wipe-x) var(--wipe-y), #000 40%, transparent 78%)",
              maskImage:
                "radial-gradient(circle 170px at var(--wipe-x) var(--wipe-y), #000 40%, transparent 78%)",
            }}
          >
            <Image
              src="/images/home/dining-room.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="shell pointer-events-none relative flex h-full flex-col justify-between py-24">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-cream/60">
            <span className="size-1.5 rounded-full bg-gold" />
            Wipe the glass to look inside
          </div>
          <div className="max-w-xl">
            <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] text-cream">
              Dinner from 18:30, Tuesday to Saturday.
            </h2>
            <p className="mt-4 text-sm text-cream/70">
              14 Rue de Bretagne, Paris 3e.
            </p>
            <Link
              href="/reservations"
              className="btn btn-solid pointer-events-auto mt-7"
            >
              Book a table for tonight
            </Link>
          </div>
        </div>
      </div>
      <div className="h-[90svh]" aria-hidden="true" />
    </section>
  );
}

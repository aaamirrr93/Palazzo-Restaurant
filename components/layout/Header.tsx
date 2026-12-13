"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ABSOLUTE_NAV } from "@/constants/navigation";
import { RESTAURANT } from "@/constants/restaurant";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-cream/10 bg-ink/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-[78px] items-center justify-between gap-6">
        <Link
          href="/"
          className="font-serif text-[26px] italic leading-none text-gold"
        >
          Palazzo
        </Link>

        <nav className="hidden items-center gap-7 text-[13px] text-cream/80 lg:flex">
          {ABSOLUTE_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-cream ${
                pathname === link.href ? "text-cream" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/reservations" className="btn btn-solid hidden sm:inline-flex">
            Book a table
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex size-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:border-cream/70"
          >
            <span className="relative block h-[10px] w-[16px]">
              <span
                className={`absolute left-0 block h-px w-full bg-current transition-transform duration-300 ${
                  open ? "top-[5px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-full bg-current transition-transform duration-300 ${
                  open ? "top-[5px] -rotate-45" : "top-[9px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-ink/97 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="shell flex h-full flex-col pb-10 pt-28">
          <nav className="flex flex-col gap-1">
            {ABSOLUTE_NAV.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  transitionDelay: open ? `${80 + index * 55}ms` : "0ms",
                }}
                className={`border-b border-cream/10 py-4 font-serif text-4xl text-cream transition-all duration-500 hover:text-gold md:text-5xl ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto grid gap-6 pt-10 text-sm text-muted-foreground sm:grid-cols-2">
            <div className="space-y-1">
              <p className="eyebrow">Visit</p>
              <p className="text-cream/80">
                {RESTAURANT.addressLine}, {RESTAURANT.cityLine}
              </p>
              <p className="text-cream/80">{RESTAURANT.email}</p>
            </div>
            <div className="space-y-1">
              <p className="eyebrow">Hours</p>
              {RESTAURANT.hours.map((entry) => (
                <p key={entry.days} className="text-cream/80">
                  {entry.days} · {entry.time}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

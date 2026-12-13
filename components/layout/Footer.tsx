import Link from "next/link";
import { ABSOLUTE_NAV } from "@/constants/navigation";
import { RESTAURANT } from "@/constants/restaurant";

export function Footer() {
  return (
    <footer className="bg-ink">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="font-serif text-[34px] italic leading-none text-gold"
            >
              Palazzo
            </Link>
            <p className="mt-5 max-w-[22ch] text-sm leading-relaxed text-muted-foreground">
              One table, eight courses and the season as it arrives. Rue de
              Bretagne, Paris 3e.
            </p>
          </div>

          <div>
            <p className="eyebrow">Visit</p>
            <address className="mt-4 space-y-1 text-sm not-italic text-cream/80">
              <p>{RESTAURANT.addressLine}</p>
              <p>{RESTAURANT.cityLine}</p>
              <p className="pt-2">
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="link-underline"
                >
                  {RESTAURANT.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <p className="eyebrow">Hours</p>
            <dl className="mt-4 space-y-2 text-sm text-cream/80">
              {RESTAURANT.hours.map((entry) => (
                <div key={entry.days}>
                  <dt className="text-cream/50">{entry.days}</dt>
                  <dd>{entry.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="eyebrow">Pages</p>
            <nav className="mt-4 flex flex-col gap-2 text-sm text-cream/80">
              {ABSOLUTE_NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Palazzo, Paris. All rights reserved.</p>
          <div className="flex gap-5">
            {RESTAURANT.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-cream"
              >
                {social.label}
              </a>
            ))}
            <a
              href={`mailto:${RESTAURANT.email}`}
              className="transition-colors hover:text-cream"
            >
              Newsletter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

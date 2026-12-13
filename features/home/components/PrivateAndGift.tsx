import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { MediaReveal } from "@/components/shared/MediaReveal";

const GIFT_AMOUNTS = [100, 250, 480];

export function PrivateAndGift() {
  return (
    <section className="border-y border-cream/10 bg-ink py-20 md:py-28">
      <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <MediaReveal className="group relative aspect-[10/9] overflow-hidden rounded-sm">
            <Image
              src="/images/home/cellar-room.jpg"
              alt="The Cellar Room, a long candlelit table beside a wall of wine"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </MediaReveal>
          <div className="mt-7 flex items-start justify-between gap-6">
            <div>
              <h3 className="font-serif text-[clamp(2rem,3.37vw,3rem)] leading-[1.1] tracking-[-0.01em] text-cream">
                Private dining
              </h3>
              <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-cream/65">
                The Cellar Room seats up to 14 at one long walnut table, with
                its own menu and sommelier.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-cream/45">
                <li>6 to 14 guests</li>
                <li>Own sommelier</li>
                <li>Lunch or dinner</li>
              </ul>
            </div>
            <Link href="/private-dining" className="btn btn-outline shrink-0">
              Enquire
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative flex aspect-[10/9] items-center justify-center overflow-hidden rounded-sm bg-[#1a1b1e]">
            <Image
              src="/images/shared/dark-linen.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover opacity-70"
            />
            <div className="relative w-[78%] max-w-[360px] rotate-[-3deg] rounded-[10px] bg-gradient-to-br from-[#4a3423] via-[#3a281a] to-[#2a1d14] p-6 shadow-[0_30px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10 transition-transform duration-500 hover:rotate-[-1deg] hover:scale-[1.02]">
              <div className="flex items-start justify-between">
                <span className="font-serif text-xl italic text-gold">
                  Palazzo
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-cream/45">
                  No. 0142
                </span>
              </div>
              <p className="mt-8 font-serif text-xl leading-snug text-cream">
                A tasting dinner for two
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-cream/45">
                With wine pairing
              </p>
              <div className="mt-8 flex items-end justify-between">
                <span className="text-[10px] text-cream/35">
                  14 Rue de Bretagne, Paris
                </span>
                <span className="font-serif text-2xl text-cream">€480</span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-start justify-between gap-6">
            <div>
              <h3 className="font-serif text-[clamp(2rem,3.37vw,3rem)] leading-[1.1] tracking-[-0.01em] text-cream">
                Gift a dinner
              </h3>
              <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-cream/65">
                Sent by email in a minute, or posted on cotton card. Valid for
                twelve months.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {GIFT_AMOUNTS.map((amount) => (
                  <Link
                    key={amount}
                    href="/gift-cards"
                    className="rounded-full border border-cream/20 px-3.5 py-1.5 text-xs text-cream/70 transition-colors hover:border-cream/60 hover:text-cream"
                  >
                    €{amount}
                  </Link>
                ))}
                <Link
                  href="/gift-cards"
                  className="rounded-full border border-cream/20 px-3.5 py-1.5 text-xs text-cream/70 transition-colors hover:border-cream/60 hover:text-cream"
                >
                  Any amount
                </Link>
              </div>
            </div>
            <Link href="/gift-cards" className="btn btn-outline shrink-0">
              Buy a gift card
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { RevealWords } from "@/components/shared/RevealWords";

export function Statement() {
  return (
    <section className="border-y border-cream/10 bg-ink py-24 md:py-32">
      <div className="shell grid gap-14 md:grid-cols-[1.6fr_1fr] md:items-end">
        <Reveal>
          <p className="eyebrow">Palazzo, Paris 3e</p>
          <RevealWords
            as="h2"
            className="mt-6 max-w-[16ch] font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.02] text-cream"
            parts={[
              { text: "One table," },
              { text: "eight courses", em: true, gold: true },
              { text: "and the season" },
              { text: "as it arrives.", em: true },
            ]}
          />
        </Reveal>

        <Reveal delay={120} className="md:pb-3">
          <div className="border-t border-cream/15 pt-6">
            <p className="font-serif text-2xl italic text-cream">
              Marin Aubert
            </p>
            <p className="mt-1 text-sm text-cream/55">
              Chef and owner since 2014
            </p>
            <Link
              href="/the-room"
              className="mt-6 inline-flex items-center gap-2 text-sm text-cream/80 transition-colors hover:text-cream"
            >
              Our story
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

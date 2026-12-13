import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { RevealWords } from "@/components/shared/RevealWords";

export function Statement() {
  return (
    <section className="border-y border-cream/10 bg-ink pb-24 pt-24 md:pb-[172px] md:pt-[172px]">
      <div className="shell">
        <Reveal>
          <RevealWords
            as="h2"
            className="max-w-[1280px] font-serif text-[clamp(2.6rem,6.75vw,6rem)] leading-[1] tracking-[-0.02em] text-cream"
            parts={[
              { text: "One table," },
              {
                image: {
                  src: "/images/menu/course-01.jpg",
                  shape: "circle",
                },
              },
              { text: "eight courses", em: true },
              { lineBreak: true },
              { text: "and the season" },
              {
                image: {
                  src: "/images/home/kitchen.jpg",
                  shape: "oval",
                },
              },
              { text: "as it arrives.", em: true },
            ]}
          />
        </Reveal>

        <Reveal delay={180} className="mt-10 md:mt-14">
          <div className="flex flex-wrap items-center gap-6 md:gap-14">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shared/chef-marin.jpg"
                alt="Marin Aubert"
                width={56}
                height={56}
                className="size-14 rounded-full object-cover"
              />
              <div>
                <p className="font-serif text-2xl italic leading-tight text-cream">
                  Marin Aubert
                </p>
                <p className="mt-1 text-[15px] text-cream/60">
                  Chef and owner since 2014
                </p>
              </div>
            </div>
            <Link href="/the-room" className="btn btn-outline">
              Our story
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

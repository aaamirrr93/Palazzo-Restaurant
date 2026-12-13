import Image from "next/image";
import { MediaReveal } from "@/components/shared/MediaReveal";
import { Reveal } from "@/components/shared/Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-cream/10 bg-ink pt-[78px]">
      <div
        className={`shell grid gap-10 pb-16 pt-16 md:items-end md:pb-20 md:pt-24 ${
          image ? "md:grid-cols-2" : ""
        }`}
      >
        <div className="max-w-xl">
          <Reveal variant="fade">
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-5 font-serif text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.98] text-cream">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-cream/70">
              {intro}
            </p>
          </Reveal>
          {children ? (
            <Reveal delay={260}>
              <div className="mt-8">{children}</div>
            </Reveal>
          ) : null}
        </div>
        {image ? (
          <MediaReveal className="relative aspect-[4/3] w-full overflow-hidden rounded-sm md:aspect-[5/4]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-cream/10" />
          </MediaReveal>
        ) : null}
      </div>
    </section>
  );
}

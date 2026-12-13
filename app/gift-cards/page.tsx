import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { GiftCardCustomizer } from "@/features/gift-cards/components/GiftCardCustomizer";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: "Restaurant Gift Cards — Gift a Dinner | Palazzo Paris",
  description:
    "Give a tasting dinner at Palazzo. Choose an amount, add a message and we send it by email in a minute or post it on cotton card. Valid for twelve months.",
};

const STEPS = [
  {
    title: "They get an email",
    text: "A link to the card and your message, the moment you pay.",
  },
  {
    title: "They book a table",
    text: "Online with the card code, any evening in the next 12 months.",
  },
  {
    title: "We take care of it",
    text: "The amount comes off the bill. Anything left stays on the card.",
  },
];

const FAQ = [
  {
    question: "Can it be used for private dining?",
    answer:
      "Yes. The Cellar Room accepts gift cards towards the minimum spend. Write to events@palazzo.restaurant and we will apply it to the booking.",
  },
  {
    question: "What if the menu changes?",
    answer:
      "The card holds an amount, not a dish. If the tasting menu price changes, the card covers the new price up to its value.",
  },
  {
    question: "Can I change the date or name later?",
    answer:
      "Yes. Write to us with the card number before the card is used and we will change it.",
  },
  {
    question: "Is there a refund?",
    answer:
      "Gift cards are not refundable in cash, but they stay valid for twelve months from the date of purchase.",
  },
];

export default function GiftCardsPage() {
  return (
    <>
      <PageHero
        eyebrow="Gift cards"
        title={
          <>
            Gift a <em className="text-gold">dinner</em>
          </>
        }
        intro="A Palazzo gift card covers the tasting menu, the pairing or any amount you choose. Sent in a minute, valid for twelve months."
      >
        <a href="#customise" className="btn btn-solid">
          Choose a gift card
        </a>
      </PageHero>

      <section id="customise" className="bg-ink py-16 md:py-24">
        <div className="shell">
          <GiftCardCustomizer />
        </div>
      </section>

      <section className="border-y border-cream/10 bg-[#1a1b1e] py-20">
        <div className="shell grid gap-px overflow-hidden rounded-sm bg-cream/10 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} className="bg-[#1a1b1e] p-7 md:p-8">
              <span className="font-serif text-sm italic text-gold">
                0{index + 1}
              </span>
              <h2 className="mt-3 font-serif text-2xl text-cream">
                {step.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/60">
                {step.text}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] text-cream">
            <em>Questions</em>
          </h2>
          <div className="border-t border-cream/12">
            {FAQ.map((item) => (
              <details
                key={item.question}
                className="group border-b border-cream/12 py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] text-cream/85">
                  {item.question}
                  <span className="relative flex size-5 shrink-0 items-center justify-center">
                    <span className="absolute h-px w-3.5 bg-cream/60" />
                    <span className="absolute h-3.5 w-px bg-cream/60 transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-cream/55">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

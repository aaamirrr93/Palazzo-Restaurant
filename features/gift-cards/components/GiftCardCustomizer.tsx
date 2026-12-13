"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BOOKING, RESTAURANT } from "@/constants/restaurant";

type Design = "walnut" | "linen" | "night";
type Delivery = "email" | "post";

const DESIGNS: { id: Design; label: string; className: string; dark: boolean }[] =
  [
    {
      id: "walnut",
      label: "Walnut",
      className:
        "bg-[linear-gradient(135deg,#4a3423_0%,#3a281a_55%,#241811_100%)] ring-white/10",
      dark: true,
    },
    {
      id: "linen",
      label: "Linen",
      className:
        "bg-[linear-gradient(135deg,#efe7d8_0%,#ded3bf_60%,#cabca4_100%)] ring-black/10",
      dark: false,
    },
    {
      id: "night",
      label: "Night",
      className:
        "bg-[linear-gradient(135deg,#22303b_0%,#131c24_60%,#0b1014_100%)] ring-white/10",
      dark: true,
    },
  ];

const AMOUNTS = [100, 250, 480];

const inputClass =
  "mt-2 w-full rounded-sm border border-cream/20 bg-transparent px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none";

export function GiftCardCustomizer() {
  const [design, setDesign] = useState<Design>("walnut");
  const [amount, setAmount] = useState(480);
  const [custom, setCustom] = useState("");
  const [delivery, setDelivery] = useState<Delivery>("email");
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");

  const card = DESIGNS.find((item) => item.id === design) ?? DESIGNS[0];
  const deliveryCost = delivery === "post" ? BOOKING.giftDeliveryCost : 0;
  const total = amount + deliveryCost;

  const mailto = useMemo(() => {
    const designLabel = DESIGNS.find((item) => item.id === design)?.label;
    const subject = `Gift card · €${amount}`;
    const body = `Hello,\n\nI would like a ${designLabel} gift card for €${amount}, sent ${
      delivery === "email" ? "by email today" : "by post"
    }.\n\nTo: ${to}\nFrom: ${from}\nMessage: ${message}\n\nTotal: €${total}`;
    return `mailto:${RESTAURANT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }, [amount, delivery, design, from, message, to, total]);

  const chooseAmount = (value: number) => {
    setAmount(value);
    setCustom("");
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
      <div>
        <div className="space-y-9">
          <div>
            <p className="eyebrow">1 · Choose a card</p>
            <div className="mt-3 flex gap-2">
              {DESIGNS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDesign(item.id)}
                  aria-pressed={design === item.id}
                  className={`flex-1 rounded-sm border px-3 py-2.5 text-sm transition-colors ${
                    design === item.id
                      ? "border-cream bg-cream/10 text-cream"
                      : "border-cream/20 text-cream/60 hover:border-cream/50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">2 · Amount</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {AMOUNTS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => chooseAmount(value)}
                  aria-pressed={amount === value}
                  className={`rounded-sm border px-3 py-2.5 text-sm transition-colors ${
                    amount === value && !custom
                      ? "border-cream bg-cream text-ink"
                      : "border-cream/20 text-cream/70 hover:border-cream/50"
                  }`}
                >
                  €{value}
                </button>
              ))}
            </div>
            <input
              type="number"
              min={25}
              placeholder="Any amount"
              value={custom}
              onChange={(event) => {
                const value = event.target.value;
                setCustom(value);
                setAmount(Number(value) > 0 ? Number(value) : 0);
              }}
              className={inputClass}
            />
          </div>

          <div>
            <p className="eyebrow">3 · Delivery</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDelivery("email")}
                aria-pressed={delivery === "email"}
                className={`rounded-sm border px-4 py-3 text-left text-sm transition-colors ${
                  delivery === "email"
                    ? "border-cream bg-cream/10 text-cream"
                    : "border-cream/20 text-cream/70 hover:border-cream/50"
                }`}
              >
                Email, today
              </button>
              <button
                type="button"
                onClick={() => setDelivery("post")}
                aria-pressed={delivery === "post"}
                className={`rounded-sm border px-4 py-3 text-left text-sm transition-colors ${
                  delivery === "post"
                    ? "border-cream bg-cream/10 text-cream"
                    : "border-cream/20 text-cream/70 hover:border-cream/50"
                }`}
              >
                Cotton card by post · + €{BOOKING.giftDeliveryCost}
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="to" className="eyebrow">
                To
              </label>
              <input
                id="to"
                value={to}
                onChange={(event) => setTo(event.target.value)}
                placeholder="Their name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="from" className="eyebrow">
                From
              </label>
              <input
                id="from"
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="eyebrow">
                Message
              </label>
              <textarea
                id="message"
                rows={3}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="A few words for them"
                className="mt-2 w-full rounded-sm border border-cream/20 bg-transparent px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="mb-5 text-xs uppercase tracking-[0.18em] text-cream/40">
          Preview updates as you choose
        </p>

        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-sm bg-[#151619] p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,165,107,0.12),transparent_60%)]" />
          <div
            className={`relative aspect-[16/10] w-full max-w-[400px] rounded-[10px] p-5 shadow-[0_30px_60px_rgba(0,0,0,0.5)] ring-1 ${card.className}`}
          >
            <div className="flex items-start justify-between">
              <span
                className={`font-serif text-lg italic ${
                  card.dark ? "text-gold" : "text-[#6d4c2c]"
                }`}
              >
                Palazzo
              </span>
              <span
                className={`text-[8px] uppercase tracking-[0.2em] ${
                  card.dark ? "text-cream/45" : "text-black/40"
                }`}
              >
                No. 0142
              </span>
            </div>
            <p
              className={`mt-6 font-serif text-lg leading-snug ${
                card.dark ? "text-cream" : "text-[#2a2118]"
              }`}
            >
              A dinner at Palazzo
            </p>
            <p
              className={`mt-1 text-[9px] uppercase tracking-[0.16em] ${
                card.dark ? "text-cream/45" : "text-black/40"
              }`}
            >
              {delivery === "email" ? "Sent by email" : "Cotton card by post"}
            </p>
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
              <span
                className={`text-[9px] ${
                  card.dark ? "text-cream/35" : "text-black/35"
                }`}
              >
                {to ? `To ${to}` : "For a good evening"}
              </span>
              <span
                className={`font-serif text-xl ${
                  card.dark ? "text-cream" : "text-[#2a2118]"
                }`}
              >
                €{amount}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-cream/15 pt-5">
          <span className="text-sm text-cream/60">Total</span>
          <span className="font-serif text-2xl text-cream">€{total}</span>
        </div>
        <a
          href={mailto}
          className={`btn btn-solid mt-4 w-full ${
            amount < 25 ? "pointer-events-none opacity-50" : ""
          }`}
        >
          Buy gift card
          <ArrowUpRight className="size-4" />
        </a>
        <p className="mt-3 text-xs leading-relaxed text-cream/35">
          We reply with a payment link. Valid for twelve months.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import {
  privateDiningSchema,
  type PrivateDiningValues,
} from "@/lib/validations/private-dining.schema";
import { RESTAURANT } from "@/constants/restaurant";

const inputClass =
  "h-11 w-full rounded-sm border border-cream/20 bg-transparent px-3.5 text-sm text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none";

const OCCASIONS = [
  "Dinner",
  "Lunch",
  "Birthday",
  "Anniversary",
  "Business dinner",
  "Other",
];

export function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PrivateDiningValues>({
    resolver: zodResolver(privateDiningSchema),
    defaultValues: {
      name: "",
      email: "",
      date: "",
      guests: "8",
      occasion: "Dinner",
      message: "",
    },
  });

  const onSubmit = async (values: PrivateDiningValues) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const subject = encodeURIComponent(
      `Cellar Room enquiry · ${values.date} · ${values.guests} guests`,
    );
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nDate: ${values.date}\nGuests: ${values.guests}\nOccasion: ${values.occasion}\n\n${values.message}`,
    );
    const link = document.createElement("a");
    link.href = `mailto:${RESTAURANT.eventsEmail}?subject=${subject}&body=${body}`;
    link.click();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-sm border border-cream/15 p-8">
        <span className="flex size-10 items-center justify-center rounded-full bg-gold text-ink">
          <Check className="size-5" />
        </span>
        <h3 className="mt-5 font-serif text-2xl text-cream">
          Thank you. Your email is ready to send.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-cream/60">
          If your mail app did not open, write to{" "}
          <a
            href={`mailto:${RESTAURANT.eventsEmail}`}
            className="link-underline text-cream/85"
          >
            {RESTAURANT.eventsEmail}
          </a>
          . Camille replies within a day.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="btn btn-outline mt-6"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-sm border border-cream/15 p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow">
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your name"
            className={`mt-3 ${inputClass}`}
            {...register("name")}
          />
          {errors.name ? (
            <p className="mt-2 text-xs text-[#d98a76]">{errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="eyebrow">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className={`mt-3 ${inputClass}`}
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-2 text-xs text-[#d98a76]">
              {errors.email.message}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="date" className="eyebrow">
            Date
          </label>
          <input
            id="date"
            type="date"
            className={`mt-3 ${inputClass} [color-scheme:dark]`}
            {...register("date")}
          />
          {errors.date ? (
            <p className="mt-2 text-xs text-[#d98a76]">{errors.date.message}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="guests" className="eyebrow">
            Guests
          </label>
          <input
            id="guests"
            type="number"
            min={6}
            max={14}
            className={`mt-3 ${inputClass}`}
            {...register("guests")}
          />
          {errors.guests ? (
            <p className="mt-2 text-xs text-[#d98a76]">
              {errors.guests.message}
            </p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="occasion" className="eyebrow">
            Occasion
          </label>
          <select
            id="occasion"
            className={`mt-3 ${inputClass}`}
            {...register("occasion")}
          >
            {OCCASIONS.map((occasion) => (
              <option key={occasion} value={occasion} className="bg-ink">
                {occasion}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="eyebrow">
            Tell us more
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Any details we should know"
            className="mt-3 w-full rounded-sm border border-cream/20 bg-transparent px-3.5 py-3 text-sm text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none"
            {...register("message")}
          />
          {errors.message ? (
            <p className="mt-2 text-xs text-[#d98a76]">
              {errors.message.message}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-solid mt-6 w-full disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send enquiry"}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-cream/35">
        This opens your email app with the details filled in. Camille replies
        within a day.
      </p>
    </form>
  );
}

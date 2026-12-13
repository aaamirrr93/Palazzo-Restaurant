import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink pt-24">
      <div className="shell">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-cream">
          This table is <em>not set.</em>
        </h1>
        <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-cream/55">
          The page you asked for does not exist. The dining room does.
        </p>
        <Link href="/" className="btn btn-solid mt-8">
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}

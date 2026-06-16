import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <div>
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden bg-neutral-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=1600&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">
            Our Story
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-lg leading-relaxed text-neutral-700">
          {settings.siteName} began with a simple belief: that the furniture in
          your home should be as thoughtfully made as the life you live in it.
          {" "}
          {settings.footerText}
        </p>

        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          {[
            {
              t: "Crafted to Last",
              d: "We source solid hardwoods and natural fabrics, building each piece to be passed down, not thrown away.",
            },
            {
              t: "Honest Pricing",
              d: "By selling directly, we skip the middlemen and pass the savings on to you.",
            },
            {
              t: "Designed for Living",
              d: "Every design starts with how a piece feels to use, day after day.",
            },
          ].map((b) => (
            <div key={b.t}>
              <h3 className="text-lg font-semibold text-neutral-900">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {b.d}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/products" className="btn-primary">
            Explore the collection
          </Link>
        </div>
      </div>
    </div>
  );
}

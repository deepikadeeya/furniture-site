"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type Slide = {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  align: string;
};

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  const go = useCallback(
    (n: number) => setIndex((prev) => (n + count) % count),
    [count]
  );

  useEffect(() => {
    if (count <= 1) return;
    const t = setInterval(() => setIndex((p) => (p + 1) % count), 6000);
    return () => clearInterval(t);
  }, [count]);

  if (count === 0) return null;

  return (
    <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden bg-neutral-900">
      {slides.map((s, i) => {
        const alignment =
          s.align === "center"
            ? "items-center text-center"
            : s.align === "right"
            ? "items-end text-right"
            : "items-start text-left";
        return (
          <div
            key={s.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.imageUrl}
              alt={s.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
              <div className={cn("flex w-full flex-col", alignment)}>
                <div className="max-w-xl">
                  <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
                    {s.title}
                  </h1>
                  {s.subtitle && (
                    <p className="mt-4 text-lg text-white/90">{s.subtitle}</p>
                  )}
                  {s.ctaText && (
                    <Link
                      href={s.ctaLink || "/products"}
                      className="btn mt-7 bg-white px-7 py-3 text-neutral-900 hover:bg-neutral-100"
                    >
                      {s.ctaText}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {count > 1 && (
        <>
          <button
            aria-label="Previous slide"
            onClick={() => go(index - 1)}
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 text-neutral-900 hover:bg-white"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 5l-6 5 6 5" /></svg>
          </button>
          <button
            aria-label="Next slide"
            onClick={() => go(index + 1)}
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 text-neutral-900 hover:bg-white"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 5l6 5-6 5" /></svg>
          </button>
          <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === index ? "w-8 bg-white" : "w-2 bg-white/50"
                )}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";

type Category = { id: number; name: string; slug: string };

export default function Header({
  logoText,
  categories,
}: {
  logoText: string;
  categories: Category[];
}) {
  const [open, setOpen] = useState(false);

  const nav = (
    <>
      <Link href="/products" className="hover:text-brand-700">
        All Products
      </Link>
      {categories.map((c) => (
        <Link
          key={c.id}
          href={`/products?category=${c.slug}`}
          className="hover:text-brand-700"
        >
          {c.name}
        </Link>
      ))}
      <Link href="/about" className="hover:text-brand-700">
        About
      </Link>
      <Link href="/contact" className="hover:text-brand-700">
        Contact
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-semibold tracking-[0.2em] text-neutral-900">
          {logoText}
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-700 md:flex">
          {nav}
        </nav>

        <button
          aria-label="Toggle menu"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-3 border-t border-neutral-200 px-4 py-4 text-sm font-medium text-neutral-700 md:hidden">
          {nav}
        </nav>
      )}
    </header>
  );
}

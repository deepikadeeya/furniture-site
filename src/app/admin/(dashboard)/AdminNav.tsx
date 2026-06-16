"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/slides", label: "Hero Slides" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 p-3">
      {LINKS.map((l) => {
        const active =
          l.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium",
              active
                ? "bg-brand-50 text-brand-800"
                : "text-neutral-600 hover:bg-neutral-100"
            )}
          >
            {l.label}
          </Link>
        );
      })}
      <Link
        href="/"
        target="_blank"
        className="mt-2 rounded-md px-3 py-2 text-sm text-neutral-500 hover:bg-neutral-100"
      >
        View site ↗
      </Link>
    </nav>
  );
}

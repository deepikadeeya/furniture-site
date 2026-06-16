import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const [productCount, activeCount, categoryCount, slideCount, lowStock, recent] =
    await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { active: true } }),
      prisma.category.count(),
      prisma.slide.count(),
      prisma.product.findMany({
        where: { stock: { lte: 5 } },
        orderBy: { stock: "asc" },
        take: 5,
        include: { category: true },
      }),
      prisma.product.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { category: true },
      }),
    ]);

  const stats = [
    { label: "Products", value: productCount, href: "/admin/products" },
    { label: "Active", value: activeCount, href: "/admin/products" },
    { label: "Categories", value: categoryCount, href: "/admin/categories" },
    { label: "Hero Slides", value: slideCount, href: "/admin/slides" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900">Dashboard</h1>
      <p className="mt-1 text-sm text-neutral-500">
        An overview of your storefront.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="card p-5 transition-colors hover:border-brand-300"
          >
            <div className="text-3xl font-semibold text-neutral-900">
              {s.value}
            </div>
            <div className="mt-1 text-sm text-neutral-500">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Low stock
          </h2>
          {lowStock.length === 0 ? (
            <p className="text-sm text-neutral-500">Everything is well stocked.</p>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-2">
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="text-sm text-neutral-800 hover:text-brand-700"
                  >
                    {p.name}
                  </Link>
                  <span
                    className={
                      p.stock === 0
                        ? "text-sm font-medium text-red-600"
                        : "text-sm font-medium text-amber-600"
                    }
                  >
                    {p.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-5">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Recently added
          </h2>
          {recent.length === 0 ? (
            <p className="text-sm text-neutral-500">No products yet.</p>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {recent.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-2">
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="text-sm text-neutral-800 hover:text-brand-700"
                  >
                    {p.name}
                  </Link>
                  <span className="text-sm text-neutral-500">
                    {formatPrice(p.price)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

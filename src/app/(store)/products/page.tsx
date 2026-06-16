import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ProductToolbar from "@/components/ProductToolbar";
import { cn } from "@/lib/utils";
import {
  getProducts,
  getCategories,
  getCategoryBySlug,
  type ProductSort,
} from "@/lib/data";

export const metadata: Metadata = { title: "All Products" };

type SearchParams = Promise<{
  category?: string;
  search?: string;
  sort?: string;
}>;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { category, search, sort } = await searchParams;

  const [products, categories, activeCategory] = await Promise.all([
    getProducts({
      categorySlug: category,
      search,
      sort: sort as ProductSort | undefined,
    }),
    getCategories(),
    category ? getCategoryBySlug(category) : Promise.resolve(null),
  ]);

  const heading = activeCategory ? activeCategory.name : "All Products";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold text-neutral-900">{heading}</h1>
        <p className="mt-1 text-sm text-neutral-500">
          {products.length} {products.length === 1 ? "item" : "items"}
          {search ? ` matching “${search}”` : ""}
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[200px_1fr]">
        {/* Category sidebar */}
        <aside>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Categories
          </h2>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                href="/products"
                className={cn(
                  "block rounded px-2 py-1.5 hover:bg-neutral-100",
                  !category ? "font-semibold text-brand-700" : "text-neutral-700"
                )}
              >
                All Products
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/products?category=${c.slug}`}
                  className={cn(
                    "block rounded px-2 py-1.5 hover:bg-neutral-100",
                    category === c.slug
                      ? "font-semibold text-brand-700"
                      : "text-neutral-700"
                  )}
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <div className="mb-6">
            <ProductToolbar />
          </div>

          {products.length === 0 ? (
            <div className="rounded-lg border border-dashed border-neutral-300 py-20 text-center text-neutral-500">
              No products found. Try a different search or category.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

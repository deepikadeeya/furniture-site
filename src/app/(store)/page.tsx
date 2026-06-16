import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import {
  getSettings,
  getActiveSlides,
  getCategories,
  getFeaturedProducts,
} from "@/lib/data";

export default async function HomePage() {
  const [settings, slides, categories, featured] = await Promise.all([
    getSettings(),
    getActiveSlides(),
    getCategories(),
    getFeaturedProducts(8),
  ]);

  return (
    <div>
      {settings.heroEnabled && <HeroSlider slides={slides} />}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/products?category=${c.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100"
              >
                {c.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.imageUrl}
                    alt={c.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-semibold tracking-wide text-white">
                    {c.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured products */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-semibold text-neutral-900">
              {settings.featuredTitle}
            </h2>
            {settings.featuredSubtitle && (
              <p className="mt-2 text-neutral-600">{settings.featuredSubtitle}</p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/products" className="btn-outline">
              View all products
            </Link>
          </div>
        </section>
      )}

      {/* Value props */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:grid-cols-3">
          {[
            { t: "Free Delivery", d: "On all orders over $500, right to your door." },
            { t: "5-Year Warranty", d: "Every piece is built to last and backed by us." },
            { t: "Easy Returns", d: "Not in love? Return within 30 days, no fuss." },
          ].map((f) => (
            <div key={f.t} className="text-center">
              <h3 className="text-lg font-semibold text-neutral-900">{f.t}</h3>
              <p className="mt-2 text-sm text-neutral-600">{f.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

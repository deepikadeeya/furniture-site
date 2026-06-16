import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import { formatPrice, parseGallery } from "@/lib/utils";
import { getProductBySlug, getRelatedProducts } from "@/lib/data";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description || undefined,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || !product.active) notFound();

  const related = await getRelatedProducts(
    product.id,
    product.categoryId,
    4
  );

  const images = [product.imageUrl, ...parseGallery(product.gallery)].filter(
    Boolean
  );
  const onSale = product.compareAt && product.compareAt > product.price;
  const inStock = product.stock > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <nav className="mb-8 text-sm text-neutral-500">
        <Link href="/" className="hover:text-brand-700">
          Home
        </Link>
        {" / "}
        <Link href="/products" className="hover:text-brand-700">
          Products
        </Link>
        {product.category && (
          <>
            {" / "}
            <Link
              href={`/products?category=${product.category.slug}`}
              className="hover:text-brand-700"
            >
              {product.category.name}
            </Link>
          </>
        )}
        {" / "}
        <span className="text-neutral-700">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2">
        <ProductGallery images={images} alt={product.name} />

        <div>
          {product.category && (
            <p className="text-xs uppercase tracking-wide text-neutral-400">
              {product.category.name}
            </p>
          )}
          <h1 className="mt-1 text-3xl font-semibold text-neutral-900">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold text-neutral-900">
              {formatPrice(product.price)}
            </span>
            {onSale && (
              <>
                <span className="text-lg text-neutral-400 line-through">
                  {formatPrice(product.compareAt!)}
                </span>
                <span className="rounded bg-brand-700 px-2 py-0.5 text-xs font-semibold text-white">
                  Save {formatPrice(product.compareAt! - product.price)}
                </span>
              </>
            )}
          </div>

          <p
            className={cnStock(inStock)}
          >
            {inStock ? `In stock — ${product.stock} available` : "Out of stock"}
          </p>

          {product.description && (
            <p className="mt-6 leading-relaxed text-neutral-700">
              {product.description}
            </p>
          )}

          <dl className="mt-6 space-y-2 text-sm">
            {product.material && (
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Material</dt>
                <dd className="text-neutral-800">{product.material}</dd>
              </div>
            )}
            {product.dimensions && (
              <div className="flex gap-2">
                <dt className="w-28 text-neutral-500">Dimensions</dt>
                <dd className="text-neutral-800">{product.dimensions}</dd>
              </div>
            )}
          </dl>

          <div className="mt-8 flex gap-3">
            <button className="btn-primary flex-1" disabled={!inStock}>
              {inStock ? "Add to Cart" : "Out of Stock"}
            </button>
            <Link href="/contact" className="btn-outline">
              Enquire
            </Link>
          </div>

          <p className="mt-4 text-xs text-neutral-500">
            Free delivery on orders over $500 · 5-year warranty · 30-day returns
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-2xl font-semibold text-neutral-900">
            You may also like
          </h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function cnStock(inStock: boolean): string {
  return inStock
    ? "mt-3 text-sm font-medium text-green-700"
    : "mt-3 text-sm font-medium text-red-600";
}

import Link from "next/link";
import { formatPrice } from "@/lib/utils";

type Product = {
  slug: string;
  name: string;
  price: number;
  compareAt: number | null;
  imageUrl: string;
  material: string;
  category?: { name: string } | null;
};

export default function ProductCard({ product }: { product: Product }) {
  const onSale = product.compareAt && product.compareAt > product.price;
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-neutral-100">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-400">No image</div>
        )}
        {onSale && (
          <span className="absolute left-3 top-3 rounded bg-brand-700 px-2 py-1 text-xs font-semibold text-white">
            Sale
          </span>
        )}
      </div>
      <div className="mt-3">
        {product.category?.name && (
          <p className="text-xs uppercase tracking-wide text-neutral-400">
            {product.category.name}
          </p>
        )}
        <h3 className="mt-1 text-sm font-medium text-neutral-900 group-hover:text-brand-700">
          {product.name}
        </h3>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-semibold text-neutral-900">
            {formatPrice(product.price)}
          </span>
          {onSale && (
            <span className="text-xs text-neutral-400 line-through">
              {formatPrice(product.compareAt!)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

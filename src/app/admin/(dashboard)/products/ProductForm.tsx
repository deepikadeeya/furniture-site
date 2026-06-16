import Link from "next/link";
import { saveProduct } from "../../actions";
import { parseGallery } from "@/lib/utils";

type Category = { id: number; name: string };
type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAt: number | null;
  imageUrl: string;
  gallery: string;
  stock: number;
  material: string;
  dimensions: string;
  categoryId: number | null;
  featured: boolean;
  active: boolean;
  order: number;
};

export default function ProductForm({
  product,
  categories,
}: {
  product?: Product;
  categories: Category[];
}) {
  const gallery = product ? parseGallery(product.gallery).join("\n") : "";

  return (
    <form action={saveProduct} className="space-y-6">
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="card space-y-4 p-6">
        <div>
          <label className="label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={product?.name}
            className="input"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="slug">
              Slug <span className="text-neutral-400">(optional)</span>
            </label>
            <input
              id="slug"
              name="slug"
              defaultValue={product?.slug}
              placeholder="auto-generated from name"
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="categoryId">
              Category
            </label>
            <select
              id="categoryId"
              name="categoryId"
              defaultValue={product?.categoryId ?? ""}
              className="input"
            >
              <option value="">— None —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={product?.description}
            className="input"
          />
        </div>
      </div>

      <div className="card space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="price">
              Price ($)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min="0"
              required
              defaultValue={product?.price ?? 0}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="compareAt">
              Compare-at ($)
            </label>
            <input
              id="compareAt"
              name="compareAt"
              type="number"
              step="0.01"
              min="0"
              defaultValue={product?.compareAt ?? ""}
              placeholder="optional"
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="stock">
              Stock
            </label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              required
              defaultValue={product?.stock ?? 0}
              className="input"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="material">
              Material
            </label>
            <input
              id="material"
              name="material"
              defaultValue={product?.material}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="dimensions">
              Dimensions
            </label>
            <input
              id="dimensions"
              name="dimensions"
              defaultValue={product?.dimensions}
              className="input"
            />
          </div>
        </div>
      </div>

      <div className="card space-y-4 p-6">
        <div>
          <label className="label" htmlFor="imageUrl">
            Main image URL
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            defaultValue={product?.imageUrl}
            placeholder="https://…"
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="gallery">
            Gallery image URLs
          </label>
          <textarea
            id="gallery"
            name="gallery"
            rows={3}
            defaultValue={gallery}
            placeholder="One URL per line"
            className="input"
          />
          <p className="mt-1 text-xs text-neutral-500">
            One image URL per line. These appear alongside the main image.
          </p>
        </div>
      </div>

      <div className="card space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={product?.featured}
              className="h-4 w-4 rounded border-neutral-300"
            />
            <span className="text-sm text-neutral-700">
              Featured on homepage
            </span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="active"
              defaultChecked={product ? product.active : true}
              className="h-4 w-4 rounded border-neutral-300"
            />
            <span className="text-sm text-neutral-700">
              Active (visible on storefront)
            </span>
          </label>
        </div>
        <div className="max-w-[160px]">
          <label className="label" htmlFor="order">
            Sort order
          </label>
          <input
            id="order"
            name="order"
            type="number"
            defaultValue={product?.order ?? 0}
            className="input"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button type="submit" className="btn-primary">
          {product ? "Save changes" : "Create product"}
        </button>
        <Link href="/admin/products" className="btn-outline">
          Cancel
        </Link>
      </div>
    </form>
  );
}

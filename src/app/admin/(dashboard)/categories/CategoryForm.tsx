import Link from "next/link";
import { saveCategory } from "../../actions";

type Category = {
  id: number;
  name: string;
  slug: string;
  imageUrl: string;
  order: number;
};

export default function CategoryForm({ category }: { category?: Category }) {
  return (
    <form action={saveCategory} className="space-y-4">
      {category && <input type="hidden" name="id" value={category.id} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={category?.name}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="slug">
            Slug <span className="text-neutral-400">(optional)</span>
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={category?.slug}
            placeholder="auto-generated"
            className="input"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <div>
          <label className="label" htmlFor="imageUrl">
            Image URL
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            defaultValue={category?.imageUrl}
            placeholder="https://…"
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="order">
            Sort order
          </label>
          <input
            id="order"
            name="order"
            type="number"
            defaultValue={category?.order ?? 0}
            className="input"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button type="submit" className="btn-primary">
          {category ? "Save changes" : "Add category"}
        </button>
        {category && (
          <Link href="/admin/categories" className="btn-outline">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}

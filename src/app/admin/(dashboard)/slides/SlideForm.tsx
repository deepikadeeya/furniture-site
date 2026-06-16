import Link from "next/link";
import { saveSlide } from "../../actions";

type Slide = {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  align: string;
  order: number;
  active: boolean;
};

export default function SlideForm({ slide }: { slide?: Slide }) {
  return (
    <form action={saveSlide} className="space-y-4">
      {slide && <input type="hidden" name="id" value={slide.id} />}

      <div>
        <label className="label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={slide?.title}
          className="input"
        />
      </div>

      <div>
        <label className="label" htmlFor="subtitle">
          Subtitle
        </label>
        <input
          id="subtitle"
          name="subtitle"
          defaultValue={slide?.subtitle}
          className="input"
        />
      </div>

      <div>
        <label className="label" htmlFor="imageUrl">
          Image URL
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          required
          defaultValue={slide?.imageUrl}
          placeholder="https://…"
          className="input"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="ctaText">
            Button text
          </label>
          <input
            id="ctaText"
            name="ctaText"
            defaultValue={slide?.ctaText ?? "Shop Now"}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="ctaLink">
            Button link
          </label>
          <input
            id="ctaLink"
            name="ctaLink"
            defaultValue={slide?.ctaLink ?? "/products"}
            className="input"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="align">
            Text alignment
          </label>
          <select
            id="align"
            name="align"
            defaultValue={slide?.align ?? "left"}
            className="input"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="order">
            Sort order
          </label>
          <input
            id="order"
            name="order"
            type="number"
            defaultValue={slide?.order ?? 0}
            className="input"
          />
        </div>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="active"
          defaultChecked={slide ? slide.active : true}
          className="h-4 w-4 rounded border-neutral-300"
        />
        <span className="text-sm text-neutral-700">Active</span>
      </label>

      <div className="flex gap-3">
        <button type="submit" className="btn-primary">
          {slide ? "Save changes" : "Add slide"}
        </button>
        {slide && (
          <Link href="/admin/slides" className="btn-outline">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { deleteSlide } from "../../actions";
import DeleteButton from "@/components/DeleteButton";

export const metadata: Metadata = { title: "Hero Slides" };

export default async function AdminSlidesPage() {
  const slides = await prisma.slide.findMany({ orderBy: { order: "asc" } });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">
            Hero Slides
          </h1>
          <p className="mt-1 text-sm text-neutral-500">{slides.length} total</p>
        </div>
        <Link href="/admin/slides/new" className="btn-primary">
          Add slide
        </Link>
      </div>

      <div className="space-y-4">
        {slides.map((s) => (
          <div key={s.id} className="card flex items-center gap-4 p-4">
            {s.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={s.imageUrl}
                alt=""
                className="h-20 w-32 shrink-0 rounded object-cover"
              />
            ) : (
              <div className="h-20 w-32 shrink-0 rounded bg-neutral-100" />
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate font-medium text-neutral-900">
                  {s.title}
                </h3>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-medium",
                    s.active
                      ? "bg-green-100 text-green-700"
                      : "bg-neutral-200 text-neutral-600"
                  )}
                >
                  {s.active ? "Active" : "Hidden"}
                </span>
              </div>
              <p className="truncate text-sm text-neutral-500">{s.subtitle}</p>
              <p className="mt-1 text-xs text-neutral-400">
                {s.ctaText} → {s.ctaLink} · align: {s.align} · order: {s.order}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <Link
                href={`/admin/slides/${s.id}`}
                className="text-sm font-medium text-brand-700 hover:text-brand-800"
              >
                Edit
              </Link>
              <DeleteButton action={deleteSlide} id={s.id} />
            </div>
          </div>
        ))}
        {slides.length === 0 && (
          <div className="card py-12 text-center text-neutral-500">
            No slides yet.{" "}
            <Link
              href="/admin/slides/new"
              className="text-brand-700 hover:underline"
            >
              Add your first slide
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

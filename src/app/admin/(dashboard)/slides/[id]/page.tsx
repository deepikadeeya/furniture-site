import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import SlideForm from "../SlideForm";

export const metadata: Metadata = { title: "Edit Slide" };

type Params = Promise<{ id: string }>;

export default async function EditSlidePage({ params }: { params: Params }) {
  const { id } = await params;
  const slideId = Number(id);
  if (Number.isNaN(slideId)) notFound();

  const slide = await prisma.slide.findUnique({ where: { id: slideId } });
  if (!slide) notFound();

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-neutral-900">Edit slide</h1>
      <div className="card p-6">
        <SlideForm slide={slide} />
      </div>
    </div>
  );
}

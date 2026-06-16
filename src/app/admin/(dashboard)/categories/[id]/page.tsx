import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import CategoryForm from "../CategoryForm";

export const metadata: Metadata = { title: "Edit Category" };

type Params = Promise<{ id: string }>;

export default async function EditCategoryPage({
  params,
}: {
  params: Params;
}) {
  const { id } = await params;
  const categoryId = Number(id);
  if (Number.isNaN(categoryId)) notFound();

  const category = await prisma.category.findUnique({
    where: { id: categoryId },
  });
  if (!category) notFound();

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-neutral-900">
        Edit category
      </h1>
      <div className="card p-6">
        <CategoryForm category={category} />
      </div>
    </div>
  );
}

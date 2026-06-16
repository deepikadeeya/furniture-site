import type { Metadata } from "next";
import { getCategories } from "@/lib/data";
import ProductForm from "../ProductForm";

export const metadata: Metadata = { title: "New Product" };

export default async function NewProductPage() {
  const categories = await getCategories();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-neutral-900">
        New product
      </h1>
      <ProductForm categories={categories} />
    </div>
  );
}

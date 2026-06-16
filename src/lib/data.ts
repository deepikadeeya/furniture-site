import { prisma } from "./prisma";

/** Fetch the singleton site settings, creating defaults if missing. */
export async function getSettings() {
  let settings = await prisma.setting.findUnique({ where: { id: 1 } });
  if (!settings) {
    settings = await prisma.setting.create({ data: { id: 1 } });
  }
  return settings;
}

export async function getActiveSlides() {
  return prisma.slide.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
}

export async function getCategories() {
  return prisma.category.findMany({ orderBy: { order: "asc" } });
}

export async function getFeaturedProducts(limit = 8) {
  return prisma.product.findMany({
    where: { active: true, featured: true },
    orderBy: { order: "asc" },
    take: limit,
    include: { category: true },
  });
}

export type ProductSort = "featured" | "price-asc" | "price-desc" | "newest";

const PRODUCT_ORDER: Record<ProductSort, object> = {
  featured: { order: "asc" },
  "price-asc": { price: "asc" },
  "price-desc": { price: "desc" },
  newest: { createdAt: "desc" },
};

/** Fetch active storefront products, optionally filtered by category slug / search. */
export async function getProducts(opts: {
  categorySlug?: string;
  search?: string;
  sort?: ProductSort;
} = {}) {
  const { categorySlug, search, sort = "featured" } = opts;
  return prisma.product.findMany({
    where: {
      active: true,
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search } },
              { description: { contains: search } },
              { material: { contains: search } },
            ],
          }
        : {}),
    },
    orderBy: PRODUCT_ORDER[sort] ?? PRODUCT_ORDER.featured,
    include: { category: true },
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
}

export async function getRelatedProducts(
  productId: number,
  categoryId: number | null,
  limit = 4
) {
  return prisma.product.findMany({
    where: {
      active: true,
      id: { not: productId },
      ...(categoryId ? { categoryId } : {}),
    },
    orderBy: { order: "asc" },
    take: limit,
    include: { category: true },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({ where: { slug } });
}

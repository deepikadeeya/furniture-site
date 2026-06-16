"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, getSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";

/** Throw to /admin/login if there's no valid admin session. */
async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}

// ---------------------------------------------------------------- auth

export type LoginState = { error?: string };

export async function login(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const from = String(formData.get("from") || "/admin");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const admin = await prisma.admin.findUnique({ where: { email } });
  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
    return { error: "Invalid email or password." };
  }

  await createSession({ sub: String(admin.id), email: admin.email, name: admin.name });
  redirect(from.startsWith("/admin") ? from : "/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

// ---------------------------------------------------------------- products

const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().optional(),
  description: z.string().optional(),
  price: z.coerce.number().min(0),
  compareAt: z.preprocess(
    (v) => (v === "" || v == null ? null : v),
    z.coerce.number().min(0).nullable()
  ),
  imageUrl: z.string().optional(),
  gallery: z.string().optional(),
  stock: z.coerce.number().int().min(0),
  material: z.string().optional(),
  dimensions: z.string().optional(),
  categoryId: z.preprocess(
    (v) => (v === "" || v == null ? null : v),
    z.coerce.number().int().nullable()
  ),
  featured: z.coerce.boolean(),
  active: z.coerce.boolean(),
  order: z.coerce.number().int().default(0),
});

function galleryToJson(raw: string | undefined): string {
  if (!raw) return "[]";
  const urls = raw
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);
  return JSON.stringify(urls);
}

export async function saveProduct(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") ? Number(formData.get("id")) : null;

  const parsed = productSchema.parse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    price: formData.get("price"),
    compareAt: formData.get("compareAt"),
    imageUrl: formData.get("imageUrl"),
    gallery: formData.get("gallery"),
    stock: formData.get("stock"),
    material: formData.get("material"),
    dimensions: formData.get("dimensions"),
    categoryId: formData.get("categoryId"),
    featured: formData.get("featured") === "on",
    active: formData.get("active") === "on",
    order: formData.get("order") || 0,
  });

  const data = {
    name: parsed.name,
    slug: parsed.slug ? slugify(parsed.slug) : slugify(parsed.name),
    description: parsed.description ?? "",
    price: parsed.price,
    compareAt: parsed.compareAt,
    imageUrl: parsed.imageUrl ?? "",
    gallery: galleryToJson(parsed.gallery),
    stock: parsed.stock,
    material: parsed.material ?? "",
    dimensions: parsed.dimensions ?? "",
    categoryId: parsed.categoryId,
    featured: parsed.featured,
    active: parsed.active,
    order: parsed.order,
  };

  if (id) {
    await prisma.product.update({ where: { id }, data });
  } else {
    await prisma.product.create({ data });
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  redirect("/admin/products");
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
  revalidatePath("/products");
}

// ---------------------------------------------------------------- slides

export async function saveSlide(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const data = {
    title: String(formData.get("title") || ""),
    subtitle: String(formData.get("subtitle") || ""),
    imageUrl: String(formData.get("imageUrl") || ""),
    ctaText: String(formData.get("ctaText") || "Shop Now"),
    ctaLink: String(formData.get("ctaLink") || "/products"),
    align: String(formData.get("align") || "left"),
    order: Number(formData.get("order") || 0),
    active: formData.get("active") === "on",
  };

  if (id) {
    await prisma.slide.update({ where: { id }, data });
  } else {
    await prisma.slide.create({ data });
  }
  revalidatePath("/admin/slides");
  revalidatePath("/");
  redirect("/admin/slides");
}

export async function deleteSlide(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await prisma.slide.delete({ where: { id } });
  revalidatePath("/admin/slides");
  revalidatePath("/");
}

// ---------------------------------------------------------------- categories

export async function saveCategory(formData: FormData) {
  await requireAdmin();
  const id = formData.get("id") ? Number(formData.get("id")) : null;
  const name = String(formData.get("name") || "");
  const slugInput = String(formData.get("slug") || "");
  const data = {
    name,
    slug: slugInput ? slugify(slugInput) : slugify(name),
    imageUrl: String(formData.get("imageUrl") || ""),
    order: Number(formData.get("order") || 0),
  };

  if (id) {
    await prisma.category.update({ where: { id }, data });
  } else {
    await prisma.category.create({ data });
  }
  revalidatePath("/admin/categories");
  revalidatePath("/");
  redirect("/admin/categories");
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
  revalidatePath("/");
}

// ---------------------------------------------------------------- settings

export async function saveSettings(formData: FormData) {
  await requireAdmin();
  const data = {
    siteName: String(formData.get("siteName") || ""),
    tagline: String(formData.get("tagline") || ""),
    logoText: String(formData.get("logoText") || ""),
    primaryColor: String(formData.get("primaryColor") || "#97744f"),
    heroEnabled: formData.get("heroEnabled") === "on",
    featuredTitle: String(formData.get("featuredTitle") || ""),
    featuredSubtitle: String(formData.get("featuredSubtitle") || ""),
    announceText: String(formData.get("announceText") || ""),
    announceEnabled: formData.get("announceEnabled") === "on",
    email: String(formData.get("email") || ""),
    phone: String(formData.get("phone") || ""),
    address: String(formData.get("address") || ""),
    instagram: String(formData.get("instagram") || ""),
    facebook: String(formData.get("facebook") || ""),
    footerText: String(formData.get("footerText") || ""),
  };

  await prisma.setting.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });
  revalidatePath("/", "layout");
  redirect("/admin/settings");
}

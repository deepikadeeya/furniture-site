import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@furniture.local";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

async function main() {
  console.log("Seeding database...");

  // --- Admin ---
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await prisma.admin.upsert({
    where: { email: ADMIN_EMAIL },
    update: { passwordHash },
    create: { email: ADMIN_EMAIL, passwordHash, name: "Administrator" },
  });
  console.log(`Admin ready: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);

  // --- Settings (singleton) ---
  await prisma.setting.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  // --- Categories ---
  const categoryData = [
    { name: "Living Room", slug: "living-room", order: 1, imageUrl: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80" },
    { name: "Bedroom", slug: "bedroom", order: 2, imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80" },
    { name: "Dining", slug: "dining", order: 3, imageUrl: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80" },
    { name: "Office", slug: "office", order: 4, imageUrl: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80" },
  ];
  const categories = {};
  for (const c of categoryData) {
    const cat = await prisma.category.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
    categories[c.slug] = cat.id;
  }

  // --- Slides ---
  const slides = [
    {
      title: "Modern Living, Redefined",
      subtitle: "Discover our new spring collection of sofas and lounge chairs.",
      imageUrl: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1600&q=80",
      ctaText: "Shop Living Room",
      ctaLink: "/products?category=living-room",
      align: "left",
      order: 1,
    },
    {
      title: "Rest in Style",
      subtitle: "Beds and nightstands crafted from solid oak.",
      imageUrl: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1600&q=80",
      ctaText: "Explore Bedroom",
      ctaLink: "/products?category=bedroom",
      align: "center",
      order: 2,
    },
    {
      title: "Gather Around",
      subtitle: "Dining tables that bring everyone together.",
      imageUrl: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1600&q=80",
      ctaText: "Shop Dining",
      ctaLink: "/products?category=dining",
      align: "right",
      order: 3,
    },
  ];
  await prisma.slide.deleteMany({});
  for (const s of slides) await prisma.slide.create({ data: s });

  // --- Products ---
  const products = [
    {
      name: "Aspen Linen Sofa", slug: "aspen-linen-sofa", price: 1299, compareAt: 1599,
      category: "living-room", featured: true, stock: 12, material: "Linen, Solid Oak",
      dimensions: "220 x 95 x 85 cm",
      description: "A generous three-seater with deep cushions and a sculpted oak base. Upholstered in stain-resistant linen.",
      imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    },
    {
      name: "Nordic Lounge Chair", slug: "nordic-lounge-chair", price: 549,
      category: "living-room", featured: true, stock: 20, material: "Wool, Walnut",
      dimensions: "75 x 80 x 90 cm",
      description: "An ergonomic accent chair with a curved walnut frame and plush wool seat.",
      imageUrl: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    },
    {
      name: "Marble Coffee Table", slug: "marble-coffee-table", price: 689,
      category: "living-room", featured: false, stock: 8, material: "Carrara Marble, Brass",
      dimensions: "120 x 60 x 40 cm",
      description: "A statement centerpiece pairing genuine Carrara marble with a brushed brass frame.",
      imageUrl: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80",
    },
    {
      name: "Oakwood Platform Bed", slug: "oakwood-platform-bed", price: 1149, compareAt: 1349,
      category: "bedroom", featured: true, stock: 6, material: "Solid Oak",
      dimensions: "210 x 180 x 100 cm (Queen)",
      description: "A low-profile platform bed in solid oak with an integrated headboard.",
      imageUrl: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&q=80",
    },
    {
      name: "Linen Bedside Table", slug: "linen-bedside-table", price: 229,
      category: "bedroom", featured: false, stock: 30, material: "Oak Veneer",
      dimensions: "45 x 40 x 55 cm",
      description: "A compact two-drawer nightstand with soft-close runners.",
      imageUrl: "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?w=800&q=80",
    },
    {
      name: "Walnut Dining Table", slug: "walnut-dining-table", price: 1499,
      category: "dining", featured: true, stock: 5, material: "Solid Walnut",
      dimensions: "200 x 100 x 75 cm",
      description: "Seats up to eight. A single live-edge walnut slab on tapered legs.",
      imageUrl: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=800&q=80",
    },
    {
      name: "Woven Dining Chair", slug: "woven-dining-chair", price: 189,
      category: "dining", featured: false, stock: 40, material: "Rattan, Ash",
      dimensions: "48 x 52 x 82 cm",
      description: "Hand-woven rattan back with a sturdy steam-bent ash frame.",
      imageUrl: "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80",
    },
    {
      name: "Studio Writing Desk", slug: "studio-writing-desk", price: 459,
      category: "office", featured: false, stock: 15, material: "Bamboo, Steel",
      dimensions: "140 x 60 x 75 cm",
      description: "A minimalist desk with a cable-management channel and bamboo top.",
      imageUrl: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
    },
    {
      name: "Ergonomic Task Chair", slug: "ergonomic-task-chair", price: 379, compareAt: 449,
      category: "office", featured: true, stock: 18, material: "Mesh, Aluminum",
      dimensions: "68 x 68 x 120 cm",
      description: "Breathable mesh back with adjustable lumbar support and armrests.",
      imageUrl: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
    },
  ];

  await prisma.product.deleteMany({});
  let order = 1;
  for (const p of products) {
    const { category, ...rest } = p;
    await prisma.product.create({
      data: { ...rest, order: order++, categoryId: categories[category] || null },
    });
  }

  console.log(`Seeded ${categoryData.length} categories, ${slides.length} slides, ${products.length} products.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

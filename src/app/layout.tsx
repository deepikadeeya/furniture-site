import type { Metadata } from "next";
import "./globals.css";
import { getSettings } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  let title = "Maison Furniture";
  let description = "Timeless pieces for modern living";
  try {
    const s = await getSettings();
    title = s.siteName;
    description = s.tagline;
  } catch {
    // database may not be ready during build — fall back to defaults
  }
  return {
    title: { default: title, template: `%s · ${title}` },
    description,
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

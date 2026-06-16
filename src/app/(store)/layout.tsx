import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSettings, getCategories } from "@/lib/data";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, categories] = await Promise.all([
    getSettings(),
    getCategories(),
  ]);

  return (
    <>
      {settings.announceEnabled && settings.announceText && (
        <div className="bg-neutral-900 px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
          {settings.announceText}
        </div>
      )}
      <Header logoText={settings.logoText} categories={categories} />
      <main className="min-h-[60vh]">{children}</main>
      <Footer
        logoText={settings.logoText}
        footerText={settings.footerText}
        email={settings.email}
        phone={settings.phone}
        address={settings.address}
        instagram={settings.instagram}
        facebook={settings.facebook}
        siteName={settings.siteName}
      />
    </>
  );
}

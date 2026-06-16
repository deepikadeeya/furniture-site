import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-semibold text-neutral-900">Get in touch</h1>
      <p className="mt-2 text-neutral-600">
        Questions about a piece, an order, or a custom request? We&apos;d love
        to hear from you.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_300px]">
        <ContactForm />

        <aside className="space-y-6 text-sm">
          {settings.email && (
            <div>
              <h3 className="font-semibold text-neutral-900">Email</h3>
              <a
                href={`mailto:${settings.email}`}
                className="text-neutral-600 hover:text-brand-700"
              >
                {settings.email}
              </a>
            </div>
          )}
          {settings.phone && (
            <div>
              <h3 className="font-semibold text-neutral-900">Phone</h3>
              <p className="text-neutral-600">{settings.phone}</p>
            </div>
          )}
          {settings.address && (
            <div>
              <h3 className="font-semibold text-neutral-900">Showroom</h3>
              <p className="text-neutral-600">{settings.address}</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

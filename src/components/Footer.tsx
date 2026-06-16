import Link from "next/link";

type FooterProps = {
  logoText: string;
  footerText: string;
  email: string;
  phone: string;
  address: string;
  instagram: string;
  facebook: string;
  siteName: string;
};

export default function Footer(p: FooterProps) {
  return (
    <footer className="mt-20 border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="text-lg font-semibold tracking-[0.2em]">{p.logoText}</div>
          <p className="mt-3 max-w-xs text-sm text-neutral-600">{p.footerText}</p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-900">Shop</h4>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li><Link href="/products" className="hover:text-brand-700">All Products</Link></li>
            <li><Link href="/products?category=living-room" className="hover:text-brand-700">Living Room</Link></li>
            <li><Link href="/products?category=bedroom" className="hover:text-brand-700">Bedroom</Link></li>
            <li><Link href="/products?category=dining" className="hover:text-brand-700">Dining</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-900">Company</h4>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li><Link href="/about" className="hover:text-brand-700">About</Link></li>
            <li><Link href="/contact" className="hover:text-brand-700">Contact</Link></li>
            <li><Link href="/admin" className="hover:text-brand-700">Admin</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-900">Get in touch</h4>
          <ul className="space-y-2 text-sm text-neutral-600">
            {p.email && <li><a href={`mailto:${p.email}`} className="hover:text-brand-700">{p.email}</a></li>}
            {p.phone && <li>{p.phone}</li>}
            {p.address && <li>{p.address}</li>}
          </ul>
          <div className="mt-3 flex gap-4 text-sm">
            {p.instagram && <a href={p.instagram} className="hover:text-brand-700">Instagram</a>}
            {p.facebook && <a href={p.facebook} className="hover:text-brand-700">Facebook</a>}
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} {p.siteName}. All rights reserved.
      </div>
    </footer>
  );
}

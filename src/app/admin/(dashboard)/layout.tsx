import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { logout } from "../actions";
import AdminNav from "./AdminNav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-neutral-200 bg-white md:flex">
        <div className="border-b border-neutral-200 px-6 py-5">
          <Link
            href="/admin"
            className="text-lg font-semibold tracking-[0.2em] text-neutral-900"
          >
            ADMIN
          </Link>
        </div>
        <AdminNav />
        <div className="mt-auto border-t border-neutral-200 p-4">
          <p className="mb-2 truncate text-xs text-neutral-500">
            {session.email}
          </p>
          <form action={logout}>
            <button className="btn-outline w-full text-sm">Sign out</button>
          </form>
        </div>
      </aside>

      <div className="flex-1">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3 md:hidden">
          <Link href="/admin" className="font-semibold tracking-[0.2em]">
            ADMIN
          </Link>
          <form action={logout}>
            <button className="text-sm text-neutral-600">Sign out</button>
          </form>
        </div>
        <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">{children}</div>
      </div>
    </div>
  );
}

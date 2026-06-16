import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { saveSettings } from "../../actions";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const s = await getSettings();

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-neutral-900">Settings</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Site-wide content and contact details.
      </p>

      <form action={saveSettings} className="mt-6 space-y-6">
        {/* Branding */}
        <fieldset className="card space-y-4 p-6">
          <legend className="px-1 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Branding
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="siteName">
                Site name
              </label>
              <input
                id="siteName"
                name="siteName"
                defaultValue={s.siteName}
                className="input"
              />
            </div>
            <div>
              <label className="label" htmlFor="logoText">
                Logo text
              </label>
              <input
                id="logoText"
                name="logoText"
                defaultValue={s.logoText}
                className="input"
              />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="tagline">
              Tagline
            </label>
            <input
              id="tagline"
              name="tagline"
              defaultValue={s.tagline}
              className="input"
            />
          </div>
          <div className="max-w-[200px]">
            <label className="label" htmlFor="primaryColor">
              Primary color
            </label>
            <input
              id="primaryColor"
              name="primaryColor"
              defaultValue={s.primaryColor}
              className="input"
            />
          </div>
        </fieldset>

        {/* Homepage */}
        <fieldset className="card space-y-4 p-6">
          <legend className="px-1 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Homepage
          </legend>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="heroEnabled"
              defaultChecked={s.heroEnabled}
              className="h-4 w-4 rounded border-neutral-300"
            />
            <span className="text-sm text-neutral-700">Show hero slider</span>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="featuredTitle">
                Featured section title
              </label>
              <input
                id="featuredTitle"
                name="featuredTitle"
                defaultValue={s.featuredTitle}
                className="input"
              />
            </div>
            <div>
              <label className="label" htmlFor="featuredSubtitle">
                Featured section subtitle
              </label>
              <input
                id="featuredSubtitle"
                name="featuredSubtitle"
                defaultValue={s.featuredSubtitle}
                className="input"
              />
            </div>
          </div>
        </fieldset>

        {/* Announcement bar */}
        <fieldset className="card space-y-4 p-6">
          <legend className="px-1 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Announcement bar
          </legend>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="announceEnabled"
              defaultChecked={s.announceEnabled}
              className="h-4 w-4 rounded border-neutral-300"
            />
            <span className="text-sm text-neutral-700">
              Show announcement bar
            </span>
          </label>
          <div>
            <label className="label" htmlFor="announceText">
              Announcement text
            </label>
            <input
              id="announceText"
              name="announceText"
              defaultValue={s.announceText}
              className="input"
            />
          </div>
        </fieldset>

        {/* Contact */}
        <fieldset className="card space-y-4 p-6">
          <legend className="px-1 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Contact &amp; footer
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                defaultValue={s.email}
                className="input"
              />
            </div>
            <div>
              <label className="label" htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                defaultValue={s.phone}
                className="input"
              />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="address">
              Address
            </label>
            <input
              id="address"
              name="address"
              defaultValue={s.address}
              className="input"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="instagram">
                Instagram URL
              </label>
              <input
                id="instagram"
                name="instagram"
                defaultValue={s.instagram}
                className="input"
              />
            </div>
            <div>
              <label className="label" htmlFor="facebook">
                Facebook URL
              </label>
              <input
                id="facebook"
                name="facebook"
                defaultValue={s.facebook}
                className="input"
              />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="footerText">
              Footer text
            </label>
            <input
              id="footerText"
              name="footerText"
              defaultValue={s.footerText}
              className="input"
            />
          </div>
        </fieldset>

        <button type="submit" className="btn-primary">
          Save settings
        </button>
      </form>
    </div>
  );
}

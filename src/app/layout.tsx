import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/constants";
import { BookingProvider } from "@/shared/components/booking/BookingProvider";
import { ActionBar, WhatsAppButton } from "@/shared/components/QuickActions";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { SiteHeader } from "@/shared/components/SiteHeader";
import { JsonLd } from "@/shared/components/JsonLd";
import { getGoogleRating } from "@/shared/lib/google-rating";
import { businessJsonLd, OG_IMAGE } from "@/shared/lib/seo";

/**
 * Plus Jakarta Sans (variable, latin subset) is self-hosted: next/font/google breaks in Turbopack dev for this
 * family ("next/font/google queries have exactly one entry") and self-hosting removes the build-time network call.
 */
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Short brand suffix keeps page titles under ~60 characters; the region is in each page's own title.
    template: `%s | Fix Appliance`,
    default: `${SITE_NAME} — Appliance Repair in Baltimore County, MD`,
  },
  description: SITE_DESCRIPTION,
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

/**
 * Pages are rebuilt at most once a day so the Google rating (`getGoogleRating`) stays current, also when the build
 * ran without SERPAPI_API_KEY. Must be a literal; keep it equal to `RATING_REVALIDATE_SECONDS`.
 */
export const revalidate = 86400;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const rating = await getGoogleRating();
  return (
    <html lang="en-US" className={jakarta.variable}>
      {/* Bottom padding keeps the footer clear of the fixed mobile action bar. */}
      <body className="flex min-h-dvh min-w-80 flex-col pb-[calc(76px+env(safe-area-inset-bottom))] lg:pb-0 touch-tablet:pb-[calc(76px+env(safe-area-inset-bottom))]">
        <JsonLd data={businessJsonLd()} />
        <BookingProvider rating={rating}>
          <a
            href="#main"
            className="sr-only z-100 rounded-full bg-brand px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" data-menu-inert className="flex-1 overflow-x-clip">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppButton />
          <ActionBar />
        </BookingProvider>
      </body>
    </html>
  );
}

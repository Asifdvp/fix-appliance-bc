import type { Metadata } from "next";
import { TERMS_OF_SERVICE } from "@/content/legal";
import LegalPage from "@/sections/legal/LegalPage";
import { pageMetadata } from "@/shared/lib/seo";
import { ROUTES } from "@/constants";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms for booking an in-home appliance repair with Fix Appliance: appointments, diagnostic fee, written quotes, parts, warranty and website use.",
  path: ROUTES.terms,
});

export default function TermsOfServicePage() {
  return <LegalPage doc={TERMS_OF_SERVICE} />;
}

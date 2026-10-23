import type { Metadata } from "next";
import { TERMS_OF_SERVICE } from "@/content/legal";
import LegalPage from "@/sections/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms for booking an in-home appliance repair with Fix Appliance: appointments, diagnostic fee, written quotes, parts, warranty and website use.",
};

export default function TermsOfServicePage() {
  return <LegalPage doc={TERMS_OF_SERVICE} />;
}

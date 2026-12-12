import type { Metadata } from "next";
import { PRIVACY_POLICY } from "@/content/legal";
import LegalPage from "@/sections/legal/LegalPage";
import { pageMetadata } from "@/shared/lib/seo";
import { ROUTES } from "@/constants";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Fix Appliance collects, uses and protects the information you share when you visit our website, book an appliance repair or contact us.",
  path: ROUTES.privacy,
});

export default function PrivacyPolicyPage() {
  return <LegalPage doc={PRIVACY_POLICY} />;
}

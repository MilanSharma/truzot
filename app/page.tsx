import type { Metadata } from "next";
import AdaHome from "@/components/AdaHome";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = {
  title: "ADA Website Compliance for Shopify & WooCommerce — Truzot",
  description:
    "Federal ADA website lawsuits hit a record 3,117 in 2025. Truzot scans your Shopify or WooCommerce store like a plaintiff's expert, fixes the actual theme code — not an overlay — and keeps a dated conformance log. Free scan in 24 hours.",
  alternates: { canonical: SITE_CONFIG.url },
  twitter: {
    card: "summary_large_image",
    title: "ADA Website Compliance for Shopify & WooCommerce — Truzot",
    description:
      "Real WCAG 2.2 AA code remediation + conformance evidence for e-commerce. Free scan, fixed-price audit, protection plans from $299/mo.",
  },
  openGraph: {
    title: "ADA Website Compliance for Shopify & WooCommerce — Truzot",
    description:
      "Real WCAG 2.2 AA code remediation + conformance evidence for e-commerce. Free scan, fixed-price audit, protection plans from $299/mo.",
    url: SITE_CONFIG.url,
  },
};

export default function LandingPage() {
  return <AdaHome />;
}

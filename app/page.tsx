import type { Metadata } from "next";
import AdaHome from "@/components/AdaHome";
import { SITE_CONFIG } from "@/lib/seo";

const TITLE = "ADA Website Compliance for Shopify & WooCommerce — Truzot";
const DESCRIPTION =
  "Federal ADA website lawsuits hit a record 3,117 in 2025. Truzot scans your Shopify or WooCommerce store like a plaintiff's expert, fixes the actual theme code — not an overlay — and keeps a dated conformance log. Free scan in 24 hours.";
const OG_IMAGE = `${SITE_CONFIG.url}/og-ada.png`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE_CONFIG.url },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Real WCAG 2.2 AA code remediation + conformance evidence for e-commerce. Free scan, fixed-price audit, protection plans from $299/mo.",
    images: [OG_IMAGE],
  },
  openGraph: {
    title: TITLE,
    description:
      "Real WCAG 2.2 AA code remediation + conformance evidence for e-commerce. Free scan, fixed-price audit, protection plans from $299/mo.",
    url: SITE_CONFIG.url,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Truzot ADA Compliance — WCAG 2.2 AA remediation for Shopify & WooCommerce",
      },
    ],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Truzot ADA Compliance",
  description: DESCRIPTION,
  url: SITE_CONFIG.url,
  provider: {
    "@type": "Organization",
    name: "Truzot",
    url: SITE_CONFIG.url,
  },
  areaServed: "US",
  offers: [
    {
      "@type": "Offer",
      name: "ADA Audit",
      price: "497",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "ADA Protection Plan",
      price: "299",
      priceCurrency: "USD",
    },
  ],
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <AdaHome />
    </>
  );
}

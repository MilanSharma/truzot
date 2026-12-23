import "./globals.css";
import { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import { PostHogProvider } from "@/components/PostHogProvider";
import { ToastProvider } from "@/components/Toast";
import { ThemeProvider } from "@/components/ThemeProvider";
import GoogleAds from "@/components/GoogleAds";
import {
  OrganizationSchema,
  WebSiteSchema,
  ServiceSchema,
} from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/seo";



const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#A3E635",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Truzot — ADA Compliance & WCAG Remediation for E-Commerce",
    template: "%s — Truzot",
  },
  description:
    "Real WCAG 2.2 AA code remediation, conformance evidence logs, and ongoing protection for Shopify and WooCommerce stores facing ADA Title III lawsuits.",
  keywords: [
    "ADA compliance",
    "WCAG 2.2 AA",
    "website accessibility",
    "Shopify accessibility",
    "WooCommerce accessibility",
    "ADA lawsuit",
    "accessibility remediation",
    "conformance evidence",
    "e-commerce accessibility",
    "Section 508",
  ],
  authors: [{ name: "Truzot" }],
  creator: "Truzot",
  publisher: "Truzot",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  openGraph: {
    title: "Truzot — ADA Compliance & WCAG Remediation for E-Commerce",
    description:
      "Real WCAG 2.2 AA code remediation + conformance evidence for Shopify and WooCommerce. Free scan, fixed-price audit, protection from $299/mo.",
    url: SITE_CONFIG.url,
    siteName: "Truzot",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Truzot ADA Compliance",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Truzot — ADA Compliance & WCAG Remediation for E-Commerce",
    description:
      "Real WCAG 2.2 AA code remediation + conformance evidence for Shopify and WooCommerce. Free scan, fixed-price audit, protection from $299/mo.",
    images: [SITE_CONFIG.ogImage],
  },
  category: "technology",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${inter.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/logo.png" sizes="any" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-[var(--lime)] focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-bold"
        >
          Skip to main content
        </a>
        <OrganizationSchema />
        <WebSiteSchema />
        <ServiceSchema />
        <ThemeProvider>
          <PostHogProvider>
            <ToastProvider>
              {children}
              <Analytics />
              <GoogleAds />
            </ToastProvider>
          </PostHogProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

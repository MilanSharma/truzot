import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const ADA_LEGAL_METADATA: Record<string, { title: string; description: string; path: string }> = {
  privacy: {
    title: "Privacy Policy — ADA Compliance",
    description: "How Truzot collects, uses, and protects information for ADA compliance scan requests and remediation services.",
    path: "/legal/privacy",
  },
  terms: {
    title: "Terms of Service — ADA Compliance",
    description: "Terms governing Truzot ADA compliance scans, audits, remediation sprints, and protection plans.",
    path: "/legal/terms",
  },
  refund: {
    title: "Refund & Cancellation Policy — ADA Compliance",
    description: "Refund terms for Truzot ADA audits, remediation sprints, and monthly protection plans.",
    path: "/legal/refund",
  },
};

export function legalMetadata(key: keyof typeof ADA_LEGAL_METADATA): Metadata {
  const m = ADA_LEGAL_METADATA[key];
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: m.path },
    robots: { index: false, follow: true },
  };
}

export default function AdaLegalLayout({ title, updated, children }: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="ada-page min-h-screen bg-[#0a0a0a] text-[#fafafa]">
      <header className="border-b border-[#27272a] px-6 py-4">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div aria-hidden="true" className="w-8 h-8 rounded-lg bg-[#a3e635] flex items-center justify-center">
              <span className="text-[#0a0a0a] font-bold text-sm">T</span>
            </div>
            <span className="font-semibold">TRUZOT · ADA Compliance</span>
          </Link>
          <Link
            href="/#get-scan"
            className="text-sm bg-[#a3e635] text-[#0a0a0a] font-semibold px-4 py-2 rounded-lg hover:bg-[#65a30d] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
          >
            Get a free scan
          </Link>
        </div>
      </header>
      <main id="main-content" className="px-6 py-12">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold mb-2">{title}</h1>
          <p className="text-sm text-[#a1a1aa] mb-8">Last updated: {updated}</p>
          <div className="space-y-8 text-[#d4d4d8] leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[#fafafa] [&_h2]:mt-8 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_a]:text-[#a3e635] [&_a]:underline">
            {children}
          </div>
        </article>
      </main>
      <footer className="border-t border-[#27272a] px-6 py-8">
        <div className="mx-auto max-w-3xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#a1a1aa]">
          <p>Truzot · S Jentilly Ln · Tempe, AZ 85281</p>
          <p>
            <a className="underline hover:text-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded" href="mailto:hello@truzot.com">hello@truzot.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

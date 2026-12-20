"use client";

import { useState } from "react";

const LINKS = [
  { label: "The risk", href: "#risk" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Guide", href: "/blog/ada-website-compliance-shopify-stores-guide" },
];

export default function AdaHeader() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Primary" className="fixed top-0 left-0 right-0 z-50 border-b border-[#27272a] bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#a3e635] flex items-center justify-center">
            <span className="text-[#0a0a0a] font-bold text-sm">T</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">TRUZOT</span>
          <span className="text-xs font-medium text-[#a1a1aa] border border-[#27272a] rounded-full px-2.5 py-1">
            ADA Compliance
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#a1a1aa]">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#fafafa] transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#get-scan"
            className="hidden sm:inline-flex bg-[#a3e635] text-[#0a0a0a] text-sm font-semibold px-5 py-2 rounded-lg hover:bg-[#65a30d] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
          >
            Get a free scan
          </a>
          <button
            className="md:hidden text-[#fafafa] p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-[#27272a] bg-[#0a0a0a] px-6 py-4 flex flex-col gap-4 text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[#a1a1aa] hover:text-[#fafafa]" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#get-scan" onClick={() => setOpen(false)} className="bg-[#a3e635] text-[#0a0a0a] font-semibold px-5 py-2.5 rounded-lg text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]">
            Get a free scan
          </a>
        </div>
      )}
    </nav>
  );
}

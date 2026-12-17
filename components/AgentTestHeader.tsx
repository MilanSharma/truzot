"use client";

import { useState } from "react";

const GITHUB_URL = "https://github.com/MilanSharma/agenttest";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Docs", href: "#docs" },
  { label: "Pricing", href: "#pricing" },
];

export default function AgentTestHeader() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#27272a] bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#a3e635] flex items-center justify-center">
            <span className="text-[#0a0a0a] font-bold text-sm">T</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">TRUZOT</span>
          <span className="text-xs font-medium text-[#a1a1aa] border border-[#27272a] rounded-full px-2.5 py-1">
            AgentTest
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
            href={GITHUB_URL}
            className="hidden sm:block text-sm text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
          >
            GitHub
          </a>
          <a
            href="#install"
            className="text-sm bg-[#a3e635] text-[#0a0a0a] font-medium px-4 py-2 rounded-lg hover:bg-[#65a30d] transition-colors"
          >
            Get Started
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg border border-[#27272a]"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className={`block w-5 h-0.5 bg-[#fafafa] transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#fafafa] transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#fafafa] transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#27272a] bg-[#0a0a0a]">
          <div className="px-6 py-3 flex flex-col">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-[#a1a1aa] hover:text-[#fafafa] transition-colors border-b border-[#27272a] last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href={GITHUB_URL}
              className="py-3 text-sm text-[#a1a1aa] hover:text-[#fafafa] transition-colors border-b border-[#27272a]"
            >
              GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

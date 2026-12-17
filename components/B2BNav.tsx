"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function B2BNav() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/datasets", label: "Datasets" },
    { href: "/custom-data", label: "Custom Data" },
    { href: "/agenttest", label: "AgentTest" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="w-full fixed top-0 z-50 bg-[var(--bg)]/80 backdrop-blur-xl border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight text-[var(--text)]">
          TRUZOT
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/custom-data"
            className="btn-primary text-sm"
          >
            Request Data
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-3">
          <Link
            href="/custom-data"
            className="btn-primary text-sm px-4 py-2"
          >
            Request Data
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-[var(--text-muted)] hover:text-[var(--text)] transition"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xl">
          <div className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition border-b border-[var(--border)] last:border-0"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

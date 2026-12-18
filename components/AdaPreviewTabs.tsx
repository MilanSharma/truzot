"use client";

import { useRef, useState, type ComponentType } from "react";

const TABS = [
  { id: "report", label: "Sample Scan Report" },
  { id: "diff", label: "Preview-Theme Code Fix" },
  { id: "log", label: "Conformance Evidence Log" },
];

function ReportTab() {
  const rules: [string, number][] = [
    ["image-alt", 62],
    ["color-contrast", 46],
    ["button-name", 18],
    ["link-name", 9],
    ["label", 7],
  ];
  return (
    <div className="text-left">
      <p className="text-sm text-[#a1a1aa] mb-4">
        <span className="text-[#a3e635] font-semibold">142 WCAG 2.2 instances</span>{" "}
        across 5 pages · scanned 2026-12-18 · axe-core 4.10.2
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-[#71717a] border-b border-[#27272a]">
              <th className="py-2 pr-4 font-medium">Rule</th>
              <th className="py-2 font-medium text-right">Instances</th>
            </tr>
          </thead>
          <tbody>
            {rules.map(([r, n]) => (
              <tr key={r} className="border-b border-[#1f1f23]">
                <td className="py-2 pr-4"><code className="text-[#d9f99d]">{r}</code></td>
                <td className="py-2 text-right text-[#fafafa]">{n}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[#a1a1aa] mt-4 leading-relaxed">
        For a screen-reader shopper, missing alt text means product names are
        announced as &quot;image&quot; - and unlabeled buttons mean the cart
        icon has no accessible name at all.
      </p>
    </div>
  );
}

function DiffTab() {
  const lines: [string, string][] = [
    ["-", '<div class="cart-drawer" onclick="closeCart()">'],
    ["+", '<div class="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">'],
    [" ", "  <span class=\"close-icon\" onclick=\"closeCart()\"></span>"],
    ["-", "</div>"],
    ["+", '  <button type="button" aria-label="Close cart" onclick="closeCart()">×</button>'],
    ["+", "</div>"],
    [" ", ""],
    ["-", '<div onclick="addToCart(variantId)">Add to cart</div>'],
    ["+", '<button type="button" onclick="addToCart(variantId)">Add to cart</button>'],
    ["+", '<a href="#main-content" class="skip-link">Skip to content</a>'],
  ];
  return (
    <div className="text-left">
      <p className="text-xs text-[#71717a] mb-3 font-mono">
        snippets/cart-drawer.liquid · preview theme #142
      </p>
      <pre className="bg-[#0a0a0a] border border-[#27272a] rounded-lg p-4 text-xs leading-relaxed overflow-x-auto">
        {lines.map(([sign, text], i) => (
          <div
            key={i}
            className={
              sign === "-"
                ? "text-[#f87171]"
                : sign === "+"
                  ? "text-[#a3e635]"
                  : "text-[#a1a1aa]"
            }
          >
            {sign} {text}
          </div>
        ))}
      </pre>
      <p className="text-xs text-[#a1a1aa] mt-3">
        Real Liquid diff: clickable divs become real buttons, dialogs get
        roles, focus returns to the trigger on close.
      </p>
    </div>
  );
}

function LogTab() {
  const entries: [string, string][] = [
    ["2026-12-18 09:14 UTC", "Automated WCAG 2.2 AA scan - 142 instances, 5 pages"],
    ["2026-12-19 16:02 UTC", "PR #14 merged to preview theme - 38 fixes applied"],
    ["2026-12-20 11:45 UTC", "Manual NVDA + keyboard-only sign-off passed"],
    ["2026-12-21 08:30 UTC", "/pages/accessibility statement published"],
    ["2026-12-28 09:00 UTC", "Weekly regression scan - 0 new critical issues"],
  ];
  return (
    <div className="text-left">
      <p className="text-sm text-[#a1a1aa] mb-4">
        The dated audit trail - the documented, ongoing remediation program
        courts weigh.
      </p>
      <ol className="space-y-3">
        {entries.map(([ts, what], i) => (
          <li key={i} className="flex gap-3 text-sm">
            <span className="text-[#a3e635] shrink-0">✓</span>
            <div>
              <span className="font-mono text-xs text-[#71717a] block">{ts}</span>
              <span className="text-[#fafafa]">{what}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const PANELS: Record<string, ComponentType> = {
  report: ReportTab,
  diff: DiffTab,
  log: LogTab,
};

export default function AdaPreviewTabs() {
  const [active, setActive] = useState("report");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent, idx: number) {
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % TABS.length;
    if (e.key === "ArrowLeft") next = (idx - 1 + TABS.length) % TABS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = TABS.length - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(TABS[next].id);
      tabRefs.current[next]?.focus();
    }
  }

  const Panel = PANELS[active];

  return (
    <div className="border border-[#27272a] rounded-xl bg-[#141414] overflow-hidden">
      <div role="tablist" aria-label="Product previews" className="flex border-b border-[#27272a]">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { tabRefs.current[i] = el; }}
            role="tab"
            id={`ada-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`ada-panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`flex-1 px-4 py-3.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#a3e635] ${
              active === t.id
                ? "text-[#a3e635] border-b-2 border-[#a3e635] bg-[#0a0a0a]"
                : "text-[#a1a1aa] hover:text-[#fafafa]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`ada-panel-${active}`}
        aria-labelledby={`ada-tab-${active}`}
        className="p-6"
      >
        <Panel />
      </div>
    </div>
  );
}

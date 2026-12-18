"use client";

import { useState } from "react";

export default function AdaFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {items.map((f, i) => {
        const panelId = `faq-panel-${i}`;
        const btnId = `faq-btn-${i}`;
        const isOpen = open === i;
        return (
          <div key={f.q} className="border border-[#27272a] rounded-xl bg-[#0a0a0a]">
            <h3 className="m-0">
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full cursor-pointer px-6 py-4 font-medium text-[#fafafa] text-left flex items-center justify-between gap-4 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
              >
                {f.q}
                <span
                  aria-hidden="true"
                  className={`text-[#a3e635] transition-transform text-xl leading-none shrink-0 ${isOpen ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-6 pb-5 text-[#a1a1aa] text-sm leading-relaxed"
            >
              {f.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

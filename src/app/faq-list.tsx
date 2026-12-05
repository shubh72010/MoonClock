"use client";

import { useState } from "react";

type Faq = { q: string; a: string };

export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.q} className="py-6">
            <button
              type="button"
              className="flex w-full cursor-pointer list-none items-center justify-between gap-6 text-left text-[17px] leading-[1.5] text-ink"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className={`transition-colors ${isOpen ? "text-brass" : "hover:text-brass"}`}>{faq.q}</span>
              <span
                className={`mt-1 shrink-0 text-muted transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                aria-hidden="true"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.1" />
                </svg>
              </span>
            </button>
            <div
              id={`faq-${i}`}
              className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
            >
              <div className="overflow-hidden">
                <p className="mt-4 max-w-2xl pr-8 text-[15px] leading-[1.85] text-muted">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

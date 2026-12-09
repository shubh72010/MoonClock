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
          <div key={faq.q} className="py-5 sm:py-6">
            <button
              type="button"
              className="flex w-full cursor-pointer list-none items-start justify-between gap-5 text-left text-[16px] leading-[1.45] text-ink sm:items-center sm:gap-6 sm:text-[17px] sm:leading-[1.5]"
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
                <p className="mt-3 max-w-2xl pr-6 text-[14.5px] leading-[1.7] text-muted sm:mt-4 sm:pr-8 sm:text-[15px] sm:leading-[1.85]">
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

// Native <details>: opens with zero JS, so answers stay reachable on
// smartboard browsers too old to run the React bundle.
type Faq = { q: string; a: string };

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((faq) => (
        <details key={faq.q} className="faq-item group">
          <summary className="flex w-full cursor-pointer list-none items-start justify-between gap-5 py-5 text-left text-[16px] leading-[1.45] text-ink sm:py-6 sm:text-[17px] sm:leading-[1.5]">
            <span className="transition-colors group-hover:text-brass group-open:text-brass">
              {faq.q}
            </span>
            <span
              className="faq-icon mt-1 shrink-0 text-muted"
              aria-hidden="true"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </span>
          </summary>
          <div className="faq-body">
            <div>
              <p className="max-w-2xl pb-5 pr-6 text-[14.5px] leading-[1.7] text-muted sm:pb-6 sm:pr-8 sm:text-[15px] sm:leading-[1.85]">
                {faq.a}
              </p>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}

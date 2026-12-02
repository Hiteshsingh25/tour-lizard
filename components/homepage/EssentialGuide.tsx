import { SectionHeading } from "@/components/ui/SectionHeading";
import { essentialGuide } from "@/content/homepage";

/**
 * Essential Information (#guide): 2-column first-timer travel guide accordion using .acc styles.
 */
export function EssentialGuide({ n }: { n: string }) {
  return (
    <section id="guide" aria-labelledby="guide-title" className="sec relative isolate bg-ivory">
      <div className="wrap">
        <SectionHeading
          n={n}
          label={essentialGuide.label}
          id="guide-title"
          title={essentialGuide.title}
          note={essentialGuide.note}
          titleClass="max-w-[16ch]"
        />

        <div className="ref-guide-grid mt-10 border-t border-[var(--line-light)]">
          {essentialGuide.items.map((item) => (
            <details key={item.title} className="acc border-b border-[var(--line-light)]" data-fx="row">
              <summary className="flex min-h-14 items-center justify-between gap-6 py-5 font-display text-[1.375rem] leading-snug text-ink">
                {item.title}
                <svg className="acc-icon shrink-0" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </summary>
              <ul className="mb-6 list-disc space-y-1.5 pl-5 text-[0.9375rem] text-ink-muted">
                {item.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

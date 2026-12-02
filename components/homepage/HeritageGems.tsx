import { Link } from "next-view-transitions";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/bits";
import { heritageGems } from "@/content/homepage";

/**
 * Heritage listings & hidden gems (#gems): UNESCO World Heritage sites and lesser-known places.
 */
export function HeritageGems({ n }: { n: string }) {
  return (
    <section id="gems" aria-labelledby="gems-title" className="sec relative isolate bg-sandstone">
      <div className="wrap">
        <SectionHeading
          n={n}
          label={heritageGems.label}
          id="gems-title"
          title={heritageGems.title}
          note={heritageGems.note}
          titleClass="max-w-[16ch]"
        />

        <ul className="ref-food-grid mt-10" aria-label="UNESCO listings and hidden gems">
          {heritageGems.items.map((item) => (
            <li key={item.name} className="ref-food-card" data-fx="card">
              <p className="t-label text-terracotta">{item.kind}</p>
              <h3 className="mt-2 font-display text-[1.4375rem] leading-tight text-ink">{item.name}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{item.summary}</p>
              <div className="mt-4">
                {"href" in item && item.href ? (
                  <Link href={item.href} className="link inline-flex items-center gap-2 text-[0.75rem] font-semibold tracking-[0.14em] text-terracotta uppercase">
                    Explore <Arrow />
                  </Link>
                ) : (
                  <EnquiryButton variant="text" prefill={item.placeId ? { destinations: [item.placeId] } : undefined} className="text-[0.75rem] tracking-[0.14em] text-terracotta uppercase">
                    Ask to include
                  </EnquiryButton>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { foodCuisine } from "@/content/homepage";

/**
 * Food & Cuisine (#food): eight signature Rajasthani dishes with real photography and scroll-animated cards.
 */
export function FoodCuisine({ n }: { n: string }) {
  return (
    <section id="food" aria-labelledby="food-title" className="sec relative isolate bg-ivory">
      <div className="wrap">
        <SectionHeading
          n={n}
          label={foodCuisine.label}
          id="food-title"
          title={foodCuisine.title}
          note={foodCuisine.note}
          titleClass="max-w-[16ch]"
        />

        <ul className="ref-food-grid mt-10" aria-label="Rajasthani dishes">
          {foodCuisine.dishes.map((d) => (
            <li key={d.name} className="ref-food-card ref-food-card--media group" data-fx="card">
              <div className="ref-food-photo">
                <Photo k={d.image} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 100vw" imgClassName="ref-food-img" />
              </div>
              <div className="ref-food-body">
                <h3 className="font-display text-[1.5rem] leading-tight text-ink">{d.name}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
                  <strong className="font-semibold text-ink">What:</strong> {d.what}
                </p>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-muted">
                  <strong className="font-semibold text-ink">Origin:</strong> {d.origin}
                </p>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-muted">
                  <strong className="font-semibold text-ink">Try it:</strong> {d.tryIt}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

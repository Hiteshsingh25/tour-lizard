"use client";

import { Link } from "next-view-transitions";
import { useState } from "react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/bits";
import { getPlace, placeLinks } from "@/content/explorer";
import { heritageShowcase } from "@/content/homepage";

/**
 * Heritage & Culture (#heritage): left 9-monument selector list + right detail panel on dark forest ground.
 */
export function HeritageShowcase({ n }: { n: string }) {
  const [selectedId, setSelectedId] = useState<string>(heritageShowcase.sites[0].id);
  const current = heritageShowcase.sites.find((s) => s.id === selectedId) ?? heritageShowcase.sites[0];
  const place = getPlace(current.placeId);
  const links = place ? placeLinks(place) : { destination: null, itinerary: null };
  const href = links.destination ?? links.itinerary;

  return (
    <section id="heritage" aria-labelledby="heritage-title" className="sec on-dark relative isolate bg-forest text-ivory">
      <div className="wrap">
        <SectionHeading
          n={n}
          label={heritageShowcase.label}
          id="heritage-title"
          title={heritageShowcase.title}
          note={heritageShowcase.note}
          dark
          titleClass="max-w-[16ch]"
        />

        <div className="ref-her-grid mt-10">
          <ul className="ref-her-list" role="tablist" aria-label="Historic forts and palaces">
            {heritageShowcase.sites.map((site) => {
              const active = site.id === current.id;
              return (
                <li key={site.id} role="presentation" data-fx="row">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className="ref-her-tab"
                    onClick={() => setSelectedId(site.id)}
                  >
                    <span>{site.name}</span>
                    <span className="t-label text-[0.65rem] text-sand/80">{site.city}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="ref-her-panel" role="tabpanel" aria-live="polite" data-fx="card">
            {current.image && (
              <div className="ref-her-photo">
                <Photo k={current.image} fill sizes="(min-width: 768px) 48vw, 100vw" imgClassName="ref-her-img" />
              </div>
            )}
            <div className="ref-her-copy">
              <p className="t-label text-sand">{current.city}</p>
              <h3 className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] leading-tight text-ivory">{current.name}</h3>
              <p className="mt-4 text-ivory/90">{current.summary}</p>
              <p className="t-small mt-3 text-ivory/75">{current.note}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {href && (
                  <Link href={href} className="btn btn-primary">
                    Explore {current.city} <Arrow />
                  </Link>
                )}
                <EnquiryButton variant="secondary" prefill={{ destinations: [current.placeId] }}>
                  Include in my trip
                </EnquiryButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

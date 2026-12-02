"use client";

import { Link } from "next-view-transitions";
import { useEffect, useState } from "react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/bits";
import { getPlace, placeLinks, type Place } from "@/content/explorer";
import { royalCities, type DestinationCategory } from "@/content/homepage";

type City = {
  place: Place;
  epithet: string;
  category: DestinationCategory;
  bestTime: string;
  duration: string;
  experience: string;
  href: string | null;
};

const cities: City[] = royalCities.cities.map((c) => {
  const place = getPlace(c.id)!;
  const { itinerary, destination } = placeLinks(place);
  return {
    place,
    epithet: c.epithet,
    category: c.category,
    bestTime: c.bestTime,
    duration: c.duration,
    experience: c.experience,
    href: destination ?? itinerary,
  };
});

/**
 * Destinations showcase: category filter chips, search integration, horizontal/responsive cards
 * across all 10 places, and a live detail panel directly beneath the cards.
 */
export function RoyalCities({ n }: { n: string }) {
  const [category, setCategory] = useState<"All" | DestinationCategory>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(cities[0].place.id);

  useEffect(() => {
    const onSearch = (e: Event) => {
      const q = (e as CustomEvent<{ query: string }>).detail?.query ?? "";
      setQuery(q);
    };
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      if (id && cities.some((c) => c.place.id === id)) {
        setCategory("All");
        setSelectedId(id);
      }
    };
    window.addEventListener("rajasthan:destination-search", onSearch);
    window.addEventListener("rajasthan:select-destination", onSelect);
    return () => {
      window.removeEventListener("rajasthan:destination-search", onSearch);
      window.removeEventListener("rajasthan:select-destination", onSelect);
    };
  }, []);

  const q = query.trim().toLowerCase();
  const filtered = cities.filter(
    (c) =>
      (category === "All" || c.category === category) &&
      (!q || c.place.name.toLowerCase().includes(q) || c.epithet.toLowerCase().includes(q)),
  );
  const selected = cities.find((c) => c.place.id === selectedId) ?? filtered[0] ?? cities[0];

  useEffect(() => {
    window.dispatchEvent(new Event("rajasthan:layout-changed"));
  }, [category, query, selectedId]);

  return (
    <section id="destinations" aria-labelledby="royal-title" className="sec royal-v5 relative isolate bg-sandstone">
      <div className="wrap">
        <SectionHeading n={n} label={royalCities.label} id="royal-title" title={royalCities.title} note={royalCities.note} titleClass="max-w-[16ch]" />

        <div className="ref-chips mt-8" role="group" aria-label="Filter destinations by category">
          {royalCities.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className="ref-chip"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
          {q && (
            <button type="button" className="ref-chip" onClick={() => setQuery("")}>
              Search: &ldquo;{query}&rdquo; ×
            </button>
          )}
        </div>
      </div>

      <ul className="ref-dest-track wrap" aria-label="Destinations in Rajasthan">
        {filtered.map((c, i) => {
          const active = selected.place.id === c.place.id;
          return (
            <li key={c.place.id} id={`dest-${c.place.id}`} className={`ref-dest-item ${i % 2 === 1 ? "is-staggered" : ""}`} data-fx="card">
              <button
                type="button"
                className={`royal-card ref-dest-card group w-full text-left ${active ? "is-selected" : ""}`}
                aria-pressed={active}
                onClick={() => setSelectedId(c.place.id)}
              >
                <span className="royal-photo">
                  <Photo k={c.place.image} fill sizes="(min-width: 1024px) 24vw, 78vw" imgClassName="royal-img" as="span" />
                  <span className="royal-shade" aria-hidden="true" />
                </span>
                <span className="royal-copy">
                  <span className="royal-epithet t-label">{c.epithet}</span>
                  <span className="royal-name block">
                    {c.place.name} <span lang="hi" aria-hidden="true" className="royal-deva">{c.place.devanagari}</span>
                  </span>
                  <span className="t-small text-ivory/80">{c.category}</span>
                </span>
              </button>
            </li>
          );
        })}
        {filtered.length === 0 && (
          <li className="py-8 text-ink-muted">
            No destinations match &ldquo;{query}&rdquo;.{" "}
            <button type="button" className="prose-link" onClick={() => { setQuery(""); setCategory("All"); }}>
              Reset filters
            </button>
          </li>
        )}
      </ul>

      <div className="wrap" aria-live="polite">
        <div className="ref-detail-panel" data-fx="card">
          <div>
            <p className="t-label text-terracotta">{selected.category} · {selected.place.region}</p>
            <h3 className="mt-2 font-display text-[clamp(1.625rem,2.4vw,2.25rem)] leading-tight">
              {selected.place.name}: {selected.epithet}
            </h3>
            <p className="mt-3 max-w-[54ch] text-ink-muted">{selected.place.description}</p>
            <p className="mt-3 text-[0.9375rem] text-ink">
              <strong className="font-semibold">Signature experience:</strong> {selected.experience}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {selected.href && (
                <Link href={selected.href} className="btn btn-primary">
                  Explore {selected.place.name} <Arrow />
                </Link>
              )}
              <EnquiryButton variant={selected.href ? "secondary" : "primary"} prefill={{ destinations: [selected.place.id] }}>
                Plan a visit to {selected.place.name}
              </EnquiryButton>
            </div>
          </div>

          <dl className="ref-detail-dl">
            <div>
              <dt>Top attractions</dt>
              <dd>{selected.place.attractions.map((a) => a.name).join(", ")}</dd>
            </div>
            <div>
              <dt>Best time</dt>
              <dd>{selected.bestTime}</dd>
            </div>
            <div>
              <dt>Suggested duration</dt>
              <dd>{selected.duration}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

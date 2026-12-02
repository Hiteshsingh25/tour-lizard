"use client";

import { Link } from "next-view-transitions";
import { useState } from "react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/bits";
import { getPlace, placeLinks } from "@/content/explorer";
import { royalCities } from "@/content/homepage";
import { MAP_H, MAP_W, outlinePath, project } from "@/lib/rajasthan";

const mapPlaces = royalCities.cities.map((c) => ({
  meta: c,
  place: getPlace(c.id)!,
}));

/**
 * Dedicated interactive Map of Rajasthan section (visible on all viewports):
 * 10 clickable/keyboard-focusable SVG pins + right-hand city detail card.
 */
export function RajasthanMap({ n }: { n: string }) {
  const [selectedId, setSelectedId] = useState<string>("jaipur");
  const current = mapPlaces.find((p) => p.place.id === selectedId) ?? mapPlaces[0];
  const links = placeLinks(current.place);
  const href = links.destination ?? links.itinerary;

  const exploreInDestinations = () => {
    window.dispatchEvent(new CustomEvent("rajasthan:select-destination", { detail: { id: current.place.id } }));
    document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="mapsec" aria-labelledby="mapsec-title" className="sec on-dark relative isolate bg-forest text-ivory">
      <div className="wrap">
        <SectionHeading
          n={n}
          label="Map of Rajasthan"
          id="mapsec-title"
          title="Map of Rajasthan"
          note="Approximate positions across the state. Select a marker to inspect the city and jump to its guide."
          dark
          titleClass="max-w-[16ch]"
        />

        <div className="ref-map-grid mt-10">
          <div className="ref-map-canvas" data-fx="card">
            <svg viewBox={`-28 -24 ${MAP_W + 56} ${MAP_H + 48}`} className="h-auto w-full overflow-visible" role="img" aria-label="Interactive map of Rajasthan destinations">
              <defs>
                <pattern id="mapsec-jaali" width="18" height="18" patternUnits="userSpaceOnUse">
                  <path d="M9 0 L18 9 L9 18 L0 9 Z" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.22" />
                </pattern>
              </defs>
              <path d={outlinePath} fill="rgb(33 58 59 / 0.85)" stroke="var(--color-sand)" strokeWidth="2" />
              <path d={outlinePath} fill="url(#mapsec-jaali)" className="text-sand" />
              {mapPlaces.map(({ place }) => {
                const [x, y] = project(place.coords);
                const active = place.id === current.place.id;
                const left = ["jaisalmer", "mount-abu", "jodhpur", "chittorgarh"].includes(place.id);
                const below = !!place.labelBelow;
                return (
                  <g
                    key={place.id}
                    role="button"
                    tabIndex={0}
                    aria-label={place.name}
                    aria-pressed={active}
                    className={`ref-map-pin ${active ? "is-active" : ""}`}
                    onClick={() => setSelectedId(place.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(place.id);
                      }
                    }}
                  >
                    <circle cx={x} cy={y} r="22" fill="transparent" />
                    <circle cx={x} cy={y} r={active ? 14 : 9} fill="none" stroke="#e2b887" strokeWidth={active ? 2 : 1.2} opacity={active ? 1 : 0.55} />
                    <circle cx={x} cy={y} r={active ? 6.5 : 5} fill={active ? "#e2b887" : "#c4663a"} stroke="#182a2b" strokeWidth="2" />
                    <text
                      x={below ? x : left ? x - 14 : x + 14}
                      y={below ? y + 26 : y + 6}
                      textAnchor={below ? "middle" : left ? "end" : "start"}
                      className="ref-map-label"
                    >
                      {place.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="ref-map-info" aria-live="polite" data-fx="card">
            <p className="t-label text-sand">{current.meta.category} · {current.meta.epithet}</p>
            <h3 className="mt-2 font-display text-[2rem] leading-tight text-ivory">
              {current.place.name} <span lang="hi" aria-hidden="true" className="ml-2 text-[0.6em] text-sand/80">{current.place.devanagari}</span>
            </h3>
            <p className="mt-3 text-ivory/85">{current.place.description}</p>
            <dl className="mt-5 space-y-2 text-[0.9375rem]">
              <div>
                <dt className="t-label text-sand">Attractions</dt>
                <dd className="mt-0.5 text-ivory/90">{current.place.attractions.map((a) => a.name).join(", ")}</dd>
              </div>
              <div>
                <dt className="t-label text-sand">Suggested</dt>
                <dd className="mt-0.5 text-ivory/90">{current.meta.duration} · Best {current.meta.bestTime}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={exploreInDestinations} className="btn btn-primary">
                Explore {current.place.name} <Arrow />
              </button>
              {href ? (
                <Link href={href} className="btn btn-secondary">
                  Full guide
                </Link>
              ) : (
                <EnquiryButton variant="secondary" prefill={{ destinations: [current.place.id] }}>
                  Plan {current.place.name}
                </EnquiryButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

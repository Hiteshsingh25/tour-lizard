"use client";

import { Link } from "next-view-transitions";
import { useState, type ReactNode } from "react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { Photo } from "@/components/ui/Photo";
import { Creeper, Motif } from "@/components/ui/Ornaments";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/bits";
import { showcase, type ShowcaseItem } from "@/content/homepage";

/**
 * Experiences showcase: 12 selectable experience tiles on deep green, plus a live detail readout
 * directly beneath the grid (preserving existing Photo/ornament visuals and direct links/enquiry).
 */
export function ExperienceShowcase({ n }: { n: string }) {
  const [selectedId, setSelectedId] = useState<string>(showcase.items[0].id);
  const selected = showcase.items.find((it) => it.id === selectedId) ?? showcase.items[0];

  return (
    <section id="experiences" aria-labelledby="exp-title" className="sec showcase-v5 on-dark relative isolate overflow-hidden bg-forest text-ivory">
      <div className="showcase-jaali" aria-hidden="true" />
      <div className="wrap relative">
        <SectionHeading n={n} label={showcase.label} id="exp-title" title={showcase.title} note={showcase.note} dark titleClass="max-w-[16ch]" />
        <Creeper className="mt-10 h-6 w-full max-w-xl text-sand/60" width={560} />

        <ul className="showcase-grid showcase-grid-12" aria-label="Rajasthan experiences">
          {showcase.items.map((it) => {
            const active = selected.id === it.id;
            return (
              <li key={it.id} className={`showcase-cell showcase-${it.id}`} data-fx="card">
                <ShowcaseCard item={it} active={active} onSelect={() => setSelectedId(it.id)} />
              </li>
            );
          })}
        </ul>

        <div className="ref-exp-detail" aria-live="polite" data-fx="card">
          <div>
            <p className="t-label text-sand">Selected experience</p>
            <h3 className="mt-1.5 font-display text-[1.625rem] leading-tight text-ivory">{selected.title}</h3>
            <p className="mt-2 max-w-[65ch] text-ivory/85">{selected.text}</p>
          </div>
          <div className="shrink-0">
            {selected.href ? (
              <Link href={selected.href} className="btn btn-secondary">
                {selected.cta} <Arrow />
              </Link>
            ) : (
              <EnquiryButton variant="secondary" prefill={selected.enquire?.destinations ? { destinations: selected.enquire.destinations } : undefined}>
                {selected.cta}
              </EnquiryButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard({ item, active, onSelect }: { item: ShowcaseItem; active: boolean; onSelect: () => void }) {
  const inner: ReactNode = (
    <>
      {item.image ? (
        <span className="showcase-photo">
          <Photo k={item.image} fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" imgClassName="showcase-img" as="span" />
          <span className="showcase-shade" aria-hidden="true" />
        </span>
      ) : (
        <span className="showcase-panel" aria-hidden="true">
          {item.motif && <Motif name={item.motif} className="showcase-motif" />}
          {item.deva && <span className="showcase-deva" lang="hi">{item.deva}</span>}
        </span>
      )}
      <span className="showcase-copy">
        <span className="showcase-title block font-medium">{item.title}</span>
        <span className="showcase-text">
          <span>{item.text}</span>
        </span>
        <span className="showcase-cta">
          {active ? "Selected" : "Preview details"} <Arrow />
        </span>
      </span>
    </>
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`showcase-card group w-full text-left ${item.image ? "" : "is-panel"} ${active ? "ring-2 ring-sand" : ""}`}
    >
      {inner}
    </button>
  );
}

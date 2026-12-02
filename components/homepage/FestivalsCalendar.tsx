"use client";

import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { festivalsCalendar, type FestivalSeason } from "@/content/homepage";

/**
 * Festivals & Culture (#festivals): season filter chips + calendar card grid on sandstone.
 */
export function FestivalsCalendar({ n }: { n: string }) {
  const [season, setSeason] = useState<FestivalSeason>("All");
  const visible = festivalsCalendar.items.filter((f) => season === "All" || f.season === season);

  useEffect(() => {
    window.dispatchEvent(new Event("rajasthan:layout-changed"));
  }, [season]);

  return (
    <section id="festivals" aria-labelledby="festivals-title" className="sec relative isolate bg-sandstone">
      <div className="wrap">
        <SectionHeading
          n={n}
          label={festivalsCalendar.label}
          id="festivals-title"
          title={festivalsCalendar.title}
          note={festivalsCalendar.note}
          titleClass="max-w-[16ch]"
        />

        <div className="ref-chips mt-8" role="group" aria-label="Filter festivals by season">
          {festivalsCalendar.seasons.map((s) => (
            <button
              key={s}
              type="button"
              className="ref-chip"
              aria-pressed={season === s}
              onClick={() => setSeason(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <ul className="ref-cal-grid mt-6" aria-label="Rajasthan festivals">
          {visible.map((f) => (
            <li key={f.name} className="ref-cal-card" data-fx="card">
              <p className="t-label text-terracotta">{f.season} · {f.place}</p>
              <h3 className="mt-2 font-display text-[1.4375rem] leading-tight text-ink">{f.name}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{f.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

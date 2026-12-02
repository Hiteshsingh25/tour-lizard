"use client";

import { useEffect, useState } from "react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPlace } from "@/content/explorer";
import { plannerData } from "@/content/homepage";
import { monthOptions } from "@/lib/enquiry/options";

/**
 * Interactive Trip Planner (#planner): left controls form + right instant day-by-day draft route,
 * with a prefilled handoff into the existing EnquiryDrawer (/api/enquiry).
 */
export function TripPlanner({ n }: { n: string }) {
  const [days, setDays] = useState<number>(7);
  const [months, setMonths] = useState<{ value: string; label: string }[]>([]);
  const [month, setMonth] = useState<string>("");
  const [travellers, setTravellers] = useState<number>(2);
  const [budget, setBudget] = useState<string>(plannerData.budgets[0]);
  const [stay, setStay] = useState<string>(plannerData.stays[0]);
  const [interests, setInterests] = useState<string[]>(["Palaces", "Culture"]);

  useEffect(() => {
    const opts = monthOptions(12);
    setMonths(opts);
    const nov = opts.find((m) => m.value.endsWith("-11")) ?? opts[0];
    if (nov) setMonth(nov.value);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event("rajasthan:layout-changed"));
  }, [days]);

  const toggleInterest = (item: string) => {
    setInterests((cur) => (cur.includes(item) ? cur.filter((x) => x !== item) : [...cur, item]));
  };

  const routeIds = plannerData.routes[days] ?? plannerData.routes[7];
  const perCity = Math.floor(days / routeIds.length);
  const extra = days % routeIds.length;

  let dayNum = 1;
  const itineraryRows: { day: number; city: string; note: string; suggestion: string; transport: string }[] = [];
  routeIds.forEach((cityId, idx) => {
    const place = getPlace(cityId);
    const cityName = place?.name ?? cityId;
    const count = perCity + (idx < extra ? 1 : 0);
    for (let j = 0; j < count; j++) {
      const interestKey = interests.length ? interests[(dayNum + j) % interests.length] : "";
      const activity = interestKey ? plannerData.activities[interestKey] : "a relaxed free day";
      const firstSight = place?.attractions[0]?.name;
      const moveNote =
        j === 0 && idx > 0
          ? `Travel from ${getPlace(routeIds[idx - 1])?.name ?? routeIds[idx - 1]} to ${cityName} and settle in.`
          : j === 0
            ? `Arrive in ${cityName}.`
            : `Explore ${cityName}.`;
      itineraryRows.push({
        day: dayNum++,
        city: cityName,
        note: moveNote,
        suggestion: `Suggested: ${activity}${firstSight ? `; see ${firstSight}` : ""}.`,
        transport: j === 0 && idx > 0 ? "Transport: private car or train (confirm timings)" : "On foot / local car",
      });
    }
  });

  const selectedMonthLabel = months.find((m) => m.value === month)?.label ?? "your chosen month";

  return (
    <section id="planner" aria-labelledby="planner-title" className="sec relative isolate bg-ivory">
      <div className="wrap">
        <SectionHeading
          n={n}
          label={plannerData.label}
          id="planner-title"
          title={plannerData.title}
          note={plannerData.note}
          titleClass="max-w-[16ch]"
        />

        <div className="ref-planner-grid mt-10">
          <form className="ref-planner-form" onSubmit={(e) => e.preventDefault()} aria-label="Custom trip planner" data-fx="card">
            <label className="ref-planner-field">
              <span>Travel days</span>
              <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
                {plannerData.durations.map((d) => (
                  <option key={d} value={d}>{d} days</option>
                ))}
              </select>
            </label>

            <label className="ref-planner-field">
              <span>Travel month</span>
              <select value={month} onChange={(e) => setMonth(e.target.value)}>
                {months.map((m) => (
                  <option key={m.value} value={m.value}>{m.label}</option>
                ))}
              </select>
            </label>

            <label className="ref-planner-field">
              <span>Travellers</span>
              <input
                type="number"
                min={1}
                max={20}
                value={travellers}
                onChange={(e) => setTravellers(Math.min(20, Math.max(1, Number(e.target.value) || 1)))}
              />
            </label>

            <label className="ref-planner-field">
              <span>Budget</span>
              <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                {plannerData.budgets.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </label>

            <label className="ref-planner-field">
              <span>Stay preference</span>
              <select value={stay} onChange={(e) => setStay(e.target.value)}>
                {plannerData.stays.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>

            <fieldset className="border-0 p-0">
              <legend className="mb-2 text-[0.8125rem] font-semibold text-ink-muted">Interests</legend>
              <div className="ref-chips">
                {plannerData.interests.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="ref-chip"
                    aria-pressed={interests.includes(item)}
                    onClick={() => toggleInterest(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="pt-2">
              <EnquiryButton
                className="w-full"
                prefill={{
                  destinations: routeIds,
                  month: month || undefined,
                  adults: travellers,
                }}
              >
                Send this draft to plan
              </EnquiryButton>
            </div>
          </form>

          <div className="ref-planner-output" aria-live="polite" data-fx="card">
            <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-tight text-ink">
              {days} days · {routeIds.map((id) => getPlace(id)?.name ?? id).join(", ")}
            </h3>
            <p className="mt-1.5 text-[0.9375rem] text-ink-muted">
              {travellers} {travellers === 1 ? "traveller" : "travellers"}, {selectedMonthLabel}, {budget.toLowerCase()} pace, {stay.toLowerCase()}.
            </p>

            <ol className="mt-4 divide-y divide-[var(--line-light)] border-t border-[var(--line-light)]">
              {itineraryRows.map((row) => (
                <li key={row.day} className="ref-planner-day">
                  <span className="font-display text-[1.375rem] font-semibold text-terracotta">Day {row.day}</span>
                  <div>
                    <p className="font-semibold text-ink">{row.city}</p>
                    <p className="mt-0.5 text-[0.9375rem] text-ink-muted">
                      {row.note} {row.suggestion}
                    </p>
                    <p className="t-small mt-1 text-ink-muted/85">{row.transport}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="t-small mt-5 border border-[var(--line-light)] bg-sandstone/70 p-4 text-ink-muted">
              Draft pacing only: drive times and live hotel quotes are tailored when you submit your enquiry for {selectedMonthLabel}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

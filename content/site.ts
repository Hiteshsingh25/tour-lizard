import { canShow } from "@/lib/content-flags";
import { experiences } from "./experiences";
import { places, placeLinks } from "./explorer";
import { itineraries } from "./itineraries";
import { royalCities } from "./homepage";
import { journal } from "./journal";
import { tours } from "./tours";

export type NavLink = { href: string; label: string; note?: string };
export type NavItem = NavLink & { children?: NavLink[] };

/** Where a place leads from navigation: its destination page, else its card on the home page. */
export const placeHref = (id: string) => {
  const p = places.find((x) => x.id === id);
  return (p && placeLinks(p).destination) ?? `/#dest-${id}`;
};

/**
 * Main navigation: mirrors the reference homepage sections while linking cleanly to subpages.
 */
export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/#destinations",
    label: "Destinations",
    children: [
      ...royalCities.cities.map((c) => ({ href: placeHref(c.id), label: places.find((x) => x.id === c.id)!.name, note: c.epithet })),
      { href: "/destinations", label: "All destinations" },
    ],
  },
  {
    href: "/#experiences",
    label: "Experiences",
    children: [...experiences.map((e) => ({ href: `/experiences/${e.slug}`, label: e.title, note: e.where })), { href: "/experiences", label: "All experiences" }],
  },
  { href: "/#heritage", label: "Heritage & Culture" },
  { href: "/#food", label: "Food & Cuisine" },
  {
    href: "/#guide",
    label: "Travel Guide",
    children: [
      { href: "/#guide", label: "Essential information", note: "Best time, transport, safety & tips" },
      { href: "/story", label: "One Day in Rajasthan", note: "Interactive scroll story" },
      { href: "/our-story", label: "About Us", note: "How we plan Rajasthan journeys" },
      ...(journal.length ? [{ href: "/journal", label: "Journal", note: "Field notes and articles" }] : []),
    ],
  },
  {
    href: "/#packages",
    label: "Suggested Itineraries",
    children: [
      ...itineraries.map((i) => ({ href: `/destinations/${i.slug}/itinerary`, label: i.title, note: i.duration.label })),
      ...tours.filter((t) => canShow(!t.draft)).map((t) => ({ href: `/journeys/${t.slug}`, label: t.title, note: `${t.durationDays} days · ${t.route.join(", ")}` })),
      { href: "/#planner", label: "Interactive Trip Planner", note: "Build a custom day-by-day route" },
      { href: "/journeys", label: "All journeys" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

/** Flat list (kept for any caller that wants top-level links only). */
export const nav = mainNav.filter((n) => n.href !== "/").map(({ href, label }) => ({ href, label }));

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/cancellation-policy", label: "Cancellation & Refund Policy" },
];

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://site-url-not-set.invalid").replace(/\/$/, "");

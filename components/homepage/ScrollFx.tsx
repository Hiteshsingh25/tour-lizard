"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/story/engine";
import { useStory } from "@/lib/story/store";

/**
 * Sections that hand over to the next one as a stacked "page turn" (desktop ≥ 1024px).
 * The 2D train (#trending) pins itself, and #enquire sits directly before the footer.
 */
const STACKED = [
  "section.hero-v5",
  "#discover",
  "#destinations",
  "#experiences",
  "#heritage",
  "#food",
  "#festivals",
  "#planner",
  "#mapsec",
  "#guide",
  "#gems",
  "#packages",
  "#why-us",
  "#stories",
  "#faq",
];

/**
 * The home page's GSAP scroll layer (one gsap.context over <main>, reverted on unmount):
 *
 * 1. Section by section (≥ 1024px): each section holds its last screen while the next slides up over
 *    it, receding slightly (scale 0.94) and dimming, so the page reads one chapter at a time.
 *    pinSpacing is off, so no scroll length or anchor positions change.
 * 2. Cards ([data-fx="card"]): rise in with a 3D tilt + gentle scale in staggered batches as they
 *    enter; their ornament strokes trace in with them.
 * 3. Rows ([data-fx="row"]): staggered entrance for list rows, heritage tabs, and accordions.
 * 4. Photographs inside card frames drift smoothly as you scroll (≥ 1024px).
 *
 * Nothing runs in reduced mode (OS setting or the site's motion toggle); without JS every card is
 * simply visible, because the hidden start state is only applied here.
 */
export function ScrollFx() {
  const mode = useStory((s) => s.mode);

  useEffect(() => {
    if (mode === "reduced") return;
    const main = document.querySelector("main");
    if (!main) return;
    let cancelled = false;
    let ctx: gsap.Context | null = null;
    let raf = 0;
    let resizeRaf = 0;
    let ro: ResizeObserver | null = null;
    let onToggle: (() => void) | null = null;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        /* 2 · Cards */
        const cards = gsap.utils.toArray<HTMLElement>('[data-fx="card"]');
        gsap.set(cards, { autoAlpha: 0, y: 56, scale: 0.96, rotateX: -7, transformPerspective: 1000, transformOrigin: "50% 100%" });
        cards.forEach((card) => {
          const strokes = card.querySelectorAll<SVGElement>(".orn-draw");
          if (strokes.length) gsap.set(strokes, { strokeDashoffset: 1 });
        });
        cards.forEach((card) => {
          const siblings = card.parentElement ? Array.from(card.parentElement.children) : [card];
          const delay = (siblings.indexOf(card) % 4) * 0.08;
          ScrollTrigger.create({
            trigger: card,
            start: "top 92%",
            once: true,
            refreshPriority: -2,
            onEnter: () => {
              gsap.to(card, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
                duration: 1.05,
                delay,
                ease: "expo.out",
                overwrite: true,
                clearProps: "transform,transformPerspective",
              });
              const strokes = card.querySelectorAll(".orn-draw");
              if (strokes.length) gsap.to(strokes, { strokeDashoffset: 0, duration: 1.8, ease: "power2.out", delay: delay + 0.25 });
            },
          });
        });

        /* 3 · Rows (accordions, list items, tabs) */
        const rows = gsap.utils.toArray<HTMLElement>('[data-fx="row"]');
        gsap.set(rows, { autoAlpha: 0, y: 28 });
        rows.forEach((row) => {
          const siblings = row.parentElement ? Array.from(row.parentElement.children) : [row];
          const delay = (siblings.indexOf(row) % 6) * 0.05;
          ScrollTrigger.create({
            trigger: row,
            start: "top 94%",
            once: true,
            refreshPriority: -2,
            onEnter: () => {
              gsap.to(row, { autoAlpha: 1, y: 0, duration: 0.75, delay, ease: "power3.out", overwrite: true, clearProps: "transform" });
            },
          });
        });

        const rise = gsap.utils.toArray<HTMLElement>('[data-fx="rise"]');
        rise.forEach((el) =>
          gsap.from(el, { autoAlpha: 0, y: 80, scale: 0.96, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true, refreshPriority: -2 } }),
        );

        mm.add("(min-width: 1024px)", () => {
          /* 4 · Photo drift inside the big & editorial cards */
          gsap.utils
            .toArray<HTMLElement>(".royal-card, .showcase-card:not(.is-panel), .story-feature, .pkg-photo, .discover-photo, .ref-food-photo, .ref-her-photo")
            .forEach((frame) => {
              const img = frame.querySelector("img");
              if (!img) return;
              gsap.fromTo(
                img,
                { yPercent: -6, scale: 1.14 },
                { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true, refreshPriority: -3 } },
              );
            });

          /* 1 · Section by section stacked page-turn */
          const sections = STACKED.map((s) => main.querySelector<HTMLElement>(s)).filter((s): s is HTMLElement => !!s);
          const all = Array.from(main.querySelectorAll<HTMLElement>("section")).filter((s) => !s.parentElement?.closest("section"));
          all.forEach((s, i) => {
            s.style.position = "relative";
            s.style.zIndex = String(i + 1);
          });
          sections.forEach((section) => {
            const next = all[all.indexOf(section) + 1];
            if (!next) return;
            next.classList.add("fx-stack-next");
            const shade = document.createElement("div");
            shade.className = "fx-stack-shade";
            shade.setAttribute("aria-hidden", "true");
            section.appendChild(shade);
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: section,
                start: () => (section.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"),
                end: () => `+=${window.innerHeight}`,
                pin: true,
                pinSpacing: false,
                scrub: true,
                refreshPriority: -1,
                invalidateOnRefresh: true,
              },
            });
            tl.to(section, { scale: 0.94, transformOrigin: "50% 100%", ease: "none" }, 0).to(shade, { opacity: 0.55, ease: "none" }, 0);
          });
          return () => {
            all.forEach((s) => {
              s.style.position = "";
              s.style.zIndex = "";
            });
            main.querySelectorAll(".fx-stack-shade").forEach((n) => n.remove());
            main.querySelectorAll(".fx-stack-next").forEach((n) => n.classList.remove("fx-stack-next"));
          };
        });
      }, main);

      const scheduleRefresh = () => {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
      };

      onToggle = () => scheduleRefresh();
      main.addEventListener("toggle", onToggle, true);
      window.addEventListener("rajasthan:layout-changed", onToggle);

      if (typeof ResizeObserver !== "undefined") {
        let lastH = main.scrollHeight;
        ro = new ResizeObserver(() => {
          const nextH = main.scrollHeight;
          if (Math.abs(nextH - lastH) > 8) {
            lastH = nextH;
            scheduleRefresh();
          }
        });
        ro.observe(main);
      }

      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      ro?.disconnect();
      if (onToggle) {
        main.removeEventListener("toggle", onToggle, true);
        window.removeEventListener("rajasthan:layout-changed", onToggle);
      }
      ctx?.revert();
    };
  }, [mode]);

  return null;
}

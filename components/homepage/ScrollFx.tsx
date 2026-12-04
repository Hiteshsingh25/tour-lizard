"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/story/engine";
import { useStory } from "@/lib/story/store";

/**
 * The home page's smooth GSAP scroll layer (one gsap.context over <main>, reverted on unmount).
 * Uses natural vertical flow (no section stack-pinning) paired with smooth scrubbed parallax and
 * fluid card/row entrances:
 *
 * 1. Cards ([data-fx="card"]): smooth staggered rise + gentle scale as they enter the viewport.
 * 2. Rows ([data-fx="row"]): staggered reveal for heritage tabs, guide accordions, and FAQs.
 * 3. Smooth scrubbed parallax (≥ 1024px): hero copy/window drift and photo parallax inside cards
 *    with `scrub: 0.6` for a fluid, damped feel alongside Lenis.
 *
 * Nothing runs in reduced mode (OS setting or the site's motion toggle); without JS every element
 * renders immediately in its final state.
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

        /* 1 · Smooth staggered card entrances */
        const cards = gsap.utils.toArray<HTMLElement>('[data-fx="card"]');
        gsap.set(cards, { autoAlpha: 0, y: 40, scale: 0.97 });
        cards.forEach((card) => {
          const strokes = card.querySelectorAll<SVGElement>(".orn-draw");
          if (strokes.length) gsap.set(strokes, { strokeDashoffset: 1 });
        });
        cards.forEach((card) => {
          const siblings = card.parentElement ? Array.from(card.parentElement.children) : [card];
          const delay = (siblings.indexOf(card) % 4) * 0.07;
          ScrollTrigger.create({
            trigger: card,
            start: "top 92%",
            once: true,
            onEnter: () => {
              gsap.to(card, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.95,
                delay,
                ease: "power3.out",
                overwrite: true,
                clearProps: "transform",
              });
              const strokes = card.querySelectorAll(".orn-draw");
              if (strokes.length) gsap.to(strokes, { strokeDashoffset: 0, duration: 1.5, ease: "power2.out", delay: delay + 0.18 });
            },
          });
        });

        /* 2 · Staggered rows (accordions, heritage tabs) */
        const rows = gsap.utils.toArray<HTMLElement>('[data-fx="row"]');
        gsap.set(rows, { autoAlpha: 0, y: 22 });
        rows.forEach((row) => {
          const siblings = row.parentElement ? Array.from(row.parentElement.children) : [row];
          const delay = (siblings.indexOf(row) % 6) * 0.045;
          ScrollTrigger.create({
            trigger: row,
            start: "top 94%",
            once: true,
            onEnter: () => {
              gsap.to(row, { autoAlpha: 1, y: 0, duration: 0.7, delay, ease: "power3.out", overwrite: true, clearProps: "transform" });
            },
          });
        });

        /* 3 · Rise blocks */
        const rise = gsap.utils.toArray<HTMLElement>('[data-fx="rise"]');
        rise.forEach((el) =>
          gsap.from(el, { autoAlpha: 0, y: 48, scale: 0.98, duration: 1.05, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
        );

        /* 4 · Smooth damped scroll parallax (≥ 1024px, no pinning) */
        mm.add("(min-width: 1024px)", () => {
          const hero = main.querySelector<HTMLElement>("section.hero-v5");
          const heroCopy = hero?.querySelector<HTMLElement>(".hero-copy");
          if (hero && heroCopy) {
            gsap.to(heroCopy, {
              y: -56,
              opacity: 0.72,
              ease: "none",
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
            });
          }

          gsap.utils
            .toArray<HTMLElement>(".royal-card, .showcase-card:not(.is-panel), .story-feature, .pkg-photo, .discover-photo, .ref-food-photo, .ref-her-photo")
            .forEach((frame) => {
              const img = frame.querySelector("img");
              if (!img) return;
              gsap.fromTo(
                img,
                { yPercent: -5, scale: 1.12 },
                { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.6 } },
              );
            });

          gsap.utils.toArray<HTMLElement>(".showcase-jaali, .hero-jaali").forEach((veil) => {
            const sec = veil.closest("section");
            if (!sec) return;
            gsap.fromTo(
              veil,
              { yPercent: -4 },
              { yPercent: 4, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 0.7 } },
            );
          });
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

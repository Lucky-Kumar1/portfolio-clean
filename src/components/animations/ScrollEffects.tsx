"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Central GSAP ScrollTrigger setup. Pages opt in with data attributes:
 *   data-reveal                  fade/slide an element in
 *   data-stagger + data-stagger-item   stagger children in
 *   data-split                   word-by-word heading reveal (see SplitHeading)
 *   data-parallax="0.15"         vertical parallax (fraction of own height)
 *   data-img-reveal              clip-path image reveal (+ inner data-img-inner zoom)
 *   data-timeline                growing line + activating dots (data-timeline-line / data-timeline-item)
 *   data-hero-fade               hero content drifts and fades as you scroll away
 * Everything is skipped (content stays visible) under prefers-reduced-motion.
 */
export default function ScrollEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const all = <T extends HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);

      all("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });

      all("[data-stagger]").forEach((group) => {
        const items = group.querySelectorAll("[data-stagger-item]");
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.12,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: group, start: "top 90%", once: true },
          },
        );
      });

      all("[data-split]").forEach((heading) => {
        gsap.from(heading.querySelectorAll(".word-inner"), {
          yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.07,
          scrollTrigger: { trigger: heading, start: "top 90%", once: true },
        });
      });

      all("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax ?? "0.15");
        gsap.fromTo(el, { yPercent: -speed * 50 }, {
          yPercent: speed * 50, ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      all("[data-img-reveal]").forEach((el) => {
        const inner = el.querySelector("[data-img-inner]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power4.inOut" });
        if (inner) tl.from(inner, { scale: 1.25, duration: 1.5, ease: "power3.out" }, 0);
      });

      all("[data-timeline]").forEach((tl) => {
        const line = tl.querySelector("[data-timeline-line]");
        if (line) {
          gsap.fromTo(line, { scaleY: 0 }, {
            scaleY: 1, ease: "none",
            scrollTrigger: { trigger: tl, start: "top 65%", end: "bottom 65%", scrub: 0.4 },
          });
        }
        tl.querySelectorAll<HTMLElement>("[data-timeline-item]").forEach((item) => {
          gsap.fromTo(
            item,
            { opacity: 0, x: -24 },
            {
              opacity: 1, x: 0, duration: 0.8, ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: item, start: "top 90%", once: true },
            },
          );
          ScrollTrigger.create({
            trigger: item, start: "top 65%",
            onEnter: () => item.classList.add("is-active"),
            onLeaveBack: () => item.classList.remove("is-active"),
          });
        });
      });

      const hero = document.querySelector<HTMLElement>("#home");
      const heroFade = document.querySelector<HTMLElement>("[data-hero-fade]");
      if (hero && heroFade) {
        gsap.to(heroFade, {
          yPercent: -8, opacity: 0.25, ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    const rafId = requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return null;
}

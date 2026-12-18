"use client";

import { useEffect, useRef } from "react";

const TRAIL = [
  { ease: 0.42, opacity: 0.55 },
  { ease: 0.3, opacity: 0.35 },
  { ease: 0.22, opacity: 0.2 },
];
const RING_EASE = 0.15;
const INTERACTIVE = 'a, button, [role="button"], summary, label, select, [data-cursor]';
const TEXT_INPUT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea';

/**
 * Custom cursor: dot + lagging ring + trailing particles.
 * Positions are written straight to the DOM inside requestAnimationFrame,
 * so React never re-renders while the mouse moves.
 * Not mounted on touch / coarse-pointer devices.
 */
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.documentElement.classList.add("has-custom-cursor");

    let tx = -100, ty = -100;
    const ringPos = { x: -100, y: -100 };
    const trailPos = TRAIL.map(() => ({ x: -100, y: -100 }));
    let raf = 0;
    let visible = false;

    const setVisible = (v: boolean) => {
      if (v === visible) return;
      visible = v;
      dot.classList.toggle("is-visible", v);
      ring.classList.toggle("is-visible", v);
      trailRefs.current.forEach((t) => t?.classList.toggle("is-visible", v && !reduce));
    };

    const place = (el: HTMLElement | null, x: number, y: number) => {
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const tick = () => {
      place(dot, tx, ty);
      ringPos.x += (tx - ringPos.x) * (reduce ? 1 : RING_EASE);
      ringPos.y += (ty - ringPos.y) * (reduce ? 1 : RING_EASE);
      place(ring, ringPos.x, ringPos.y);
      if (!reduce) {
        TRAIL.forEach((t, i) => {
          const p = trailPos[i]!;
          p.x += (tx - p.x) * t.ease;
          p.y += (ty - p.y) * t.ease;
          place(trailRefs.current[i] ?? null, p.x, p.y);
        });
      }
      raf = requestAnimationFrame(tick);
    };

    const setState = (state: string) => {
      ring.dataset.state = state;
      dot.dataset.state = state;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        // Snap on first move so the ring does not fly in from the corner.
        ringPos.x = tx; ringPos.y = ty;
        trailPos.forEach((p) => { p.x = tx; p.y = ty; });
        setVisible(true);
      }
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest) return;
      if (target.closest(TEXT_INPUT)) return setState("text");
      const el = target.closest<HTMLElement>(INTERACTIVE);
      if (!el) return setState("default");
      setState(el.dataset.cursor ?? (el.classList.contains("about-stamp") ? "view" : "link"));
    };
    const onDown = () => { ring.dataset.pressed = "true"; dot.dataset.pressed = "true"; };
    const onUp = () => { ring.dataset.pressed = "false"; dot.dataset.pressed = "false"; };
    const onLeaveDoc = () => setVisible(false);
    const onEnterDoc = () => { if (tx > -100) setVisible(true); };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeaveDoc);
    document.documentElement.addEventListener("mouseenter", onEnterDoc);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeaveDoc);
      document.documentElement.removeEventListener("mouseenter", onEnterDoc);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true">
      {TRAIL.map((t, i) => (
        <div key={i} ref={(el) => { trailRefs.current[i] = el; }} className="cursor">
          <div className="cursor-trail-i" style={{ opacity: t.opacity }} />
        </div>
      ))}
      <div ref={ringRef} className="cursor" data-state="default">
        <div className="cursor-ring-i" />
      </div>
      <div ref={dotRef} className="cursor" data-state="default" style={{ zIndex: 10000 }}>
        <div className="cursor-dot-i" />
      </div>
    </div>
  );
}

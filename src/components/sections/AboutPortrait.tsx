"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { personal } from "@/data/personal";
import { asset } from "@/lib/paths";

/**
 * About panel: CS rings by default, portrait on hover / keyboard focus / tap.
 * - Mouse: hover reveals, leave hides.
 * - Keyboard: focus reveals, blur hides; Enter/Space toggles.
 * - Touch/pen: tap toggles; tapping elsewhere hides.
 */
export default function AboutPortrait({ photoSrc }: { photoSrc: string | null }) {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Touch: dismiss when tapping outside the panel.
  useEffect(() => {
    if (!revealed) return;
    const onDown = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse" && !ref.current?.contains(e.target as Node)) setRevealed(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [revealed]);

  const onPointerEnter = (e: PointerEvent) => e.pointerType === "mouse" && setRevealed(true);
  const onPointerLeave = (e: PointerEvent) => e.pointerType === "mouse" && setRevealed(false);
  const onClick = (e: React.MouseEvent) => {
    const type = (e.nativeEvent as globalThis.PointerEvent).pointerType;
    if (type && type !== "mouse") setRevealed((v) => !v);
  };
  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    // Only keyboard focus reveals; a tap also focuses and would fight the tap toggle.
    if (e.currentTarget.matches(":focus-visible")) setRevealed(true);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setRevealed((v) => !v); }
    if (e.key === "Escape") setRevealed(false);
  };

  return (
    <div
      ref={ref}
      className={`about-stamp ${revealed ? "is-revealed" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={revealed}
      aria-label={`Profile portrait of ${personal.name}. Activate to ${revealed ? "hide" : "reveal"} the photo.`}
      data-cursor="view"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
      onFocus={onFocus}
      onBlur={() => setRevealed(false)}
      onKeyDown={onKeyDown}
    >
      <div className="about-photo" aria-hidden="true">
        {photoSrc ? (
          <Image src={asset(photoSrc)} alt="" fill sizes="(max-width: 680px) 100vw, (max-width: 900px) 40vw, 420px" />
        ) : (
          <div className="about-photo-placeholder">
            Placeholder<br />Add your photo at<br />public{personal.profileImage}
          </div>
        )}
      </div>
      <span className="stamp-particle p1" />
      <span className="stamp-particle p2" />
      <span className="stamp-particle p3" />
      <span className="stamp-particle p4" />
      <div className="stamp-ring" aria-hidden="true">
        <div className="stamp-text">{personal.monogram}<span style={{ color: "var(--cyan)" }}>.</span></div>
      </div>
      <div className="photo-hint" aria-hidden="true">
        <span className="hint-hover">Hover to reveal portrait</span>
        <span className="hint-tap">Tap to reveal portrait</span>
      </div>
    </div>
  );
}

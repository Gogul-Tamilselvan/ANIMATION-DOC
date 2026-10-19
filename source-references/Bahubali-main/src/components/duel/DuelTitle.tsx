"use client";

import { forwardRef } from "react";

/**
 * The monumental cinematic title, revealed after the lightning and held briefly
 * before it fades into the battle. Minimal, strong, elegant. Opacity/scale are
 * driven by the duel orchestrator; the inner hierarchy lives here.
 */
const DuelTitle = forwardRef<HTMLDivElement, { className?: string }>(
  function DuelTitle({ className }, ref) {
    return (
      <div ref={ref} className={`duel-title ${className ?? ""}`} aria-hidden="true">
        <span className="duel-title__eyebrow">Destiny Chooses No Side</span>
        <span className="duel-title__line">Only One</span>
        <span className="duel-title__line duel-title__line--accent">Will Rise.</span>
      </div>
    );
  },
);

export default DuelTitle;

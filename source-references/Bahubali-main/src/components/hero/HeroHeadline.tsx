"use client";

import { forwardRef } from "react";

/**
 * The three-stage headline, revealed line-by-line by the intro timeline:
 *   "A Legend"  →  "Never Dies."  →  "It Awakens."
 * Each line is a block so the parent can stagger `.hero-line` children.
 * Carved-ivory Cinzel with a soft blue glow that aids, never distracts.
 */
const HeroHeadline = forwardRef<HTMLDivElement, { className?: string }>(
  function HeroHeadline({ className }, ref) {
    return (
      <div ref={ref} className={`hero-headline ${className ?? ""}`}>
        <span className="hero-line hero-line--eyebrow">A Legend</span>
        <span className="hero-line hero-line--main">Never Dies.</span>
        <span className="hero-line hero-line--accent">It Awakens.</span>
      </div>
    );
  },
);

export default HeroHeadline;

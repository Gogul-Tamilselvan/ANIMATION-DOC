"use client";

import { forwardRef } from "react";

const NAV_LINKS = ["Explore", "Menu"] as const;

/**
 * Fixed, glassmorphic navigation. Ghosted at first (~20% opacity), it's ramped
 * to full by the intro timeline. Left holds the brand; the right holds two
 * quiet links. Centre is intentionally empty to keep the frame balanced.
 */
const Navbar = forwardRef<HTMLElement, { className?: string }>(function Navbar(
  { className },
  ref,
) {
  return (
    <nav ref={ref} className={`hero-nav ${className ?? ""}`}>
      <div className="hero-nav__inner">
        {/*
          BRAND — typographic wordmark fallback.
          Drop the official logo at /public/brand/logo.svg (or .png) and replace
          the two spans below with: <img src="/brand/logo.svg" alt="Baahubali" />
        */}
        <a
          href="#"
          className="hero-brand"
          data-cursor="hover"
          aria-label="Baahubali — home"
        >
          <span className="hero-brand__mark" aria-hidden="true" />
          <span className="hero-brand__word">Baahubali</span>
        </a>

        <span className="hero-nav__spacer" />

        <div className="hero-nav__links">
          {NAV_LINKS.map((label) => (
            <a key={label} href="#" className="hero-nav__link" data-cursor="hover">
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
});

export default Navbar;

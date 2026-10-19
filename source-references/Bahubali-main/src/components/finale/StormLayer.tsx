"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { gsap } from "@/lib/gsap";

export type StormHandle = {
  /** Pulse an internal lightning glow within the clouds at (nx, ny) of viewport. */
  flash: (nx?: number, ny?: number) => void;
};

/**
 * The gathering storm: heavy, slowly drifting cloud masses with blue lightning
 * flashing deep *within* them. `flash()` pulses an internal glow (the orchestrator
 * fires full bolts separately via the shared LightningLayer). CSS-driven for a
 * rock-steady 60fps; overall intensity is controlled by the parent's opacity.
 */
const StormLayer = forwardRef<StormHandle, { className?: string }>(
  function StormLayer({ className }, ref) {
    const glowRef = useRef<HTMLDivElement | null>(null);

    useImperativeHandle(ref, () => ({
      flash: (nx = 0.28 + Math.random() * 0.44, ny = 0.12 + Math.random() * 0.3) => {
        const el = glowRef.current;
        if (!el) return;
        el.style.left = `${(nx * 100).toFixed(1)}%`;
        el.style.top = `${(ny * 100).toFixed(1)}%`;
        gsap.killTweensOf(el);
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.7 },
          {
            opacity: 0.8,
            scale: 1.1,
            duration: 0.08,
            ease: "power1.out",
            onComplete: () => gsap.to(el, { opacity: 0, duration: 0.55, ease: "power2.in" }),
          },
        );
      },
    }));

    return (
      <div className={className} aria-hidden="true">
        <div className="storm-clouds" />
        <div className="storm-clouds storm-clouds--far" />
        <div ref={glowRef} className="storm-flash" />
      </div>
    );
  },
);

export default StormLayer;

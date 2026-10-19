"use client";

import { forwardRef } from "react";

/**
 * Scene One. A black void that is also the preloader: as the frame sequence
 * loads, a divine blue glow gathers in the centre and a hairline fills. There
 * is no chrome and no copy — only anticipation. When loading completes the
 * parent fades this away straight into the glow of the hero.
 */
const CinematicLoader = forwardRef<HTMLDivElement, { progress: number }>(
  function CinematicLoader({ progress }, ref) {
    return (
      <div ref={ref} className="loader" role="status" aria-label="Entering the experience">
        <div
          className="loader__glow"
          style={{
            opacity: 0.1 + progress * 0.55,
            transform: `translate(-50%, -50%) scale(${0.65 + progress * 0.6})`,
          }}
        />
        <div className="loader__bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.02, progress)})` }} />
        </div>
      </div>
    );
  },
);

export default CinematicLoader;

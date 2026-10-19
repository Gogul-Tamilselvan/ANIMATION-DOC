"use client";

import { forwardRef } from "react";

/**
 * "Scroll to Begin" invitation with a hairline and a slowly breathing light
 * that drifts downward — a calm exhale, never a bounce.
 */
const ScrollIndicator = forwardRef<HTMLDivElement, { className?: string }>(
  function ScrollIndicator({ className }, ref) {
    return (
      <div ref={ref} className={`scroll-indicator ${className ?? ""}`} aria-hidden="true">
        <span className="scroll-indicator__label">Scroll to Begin</span>
        <span className="scroll-indicator__line">
          <span className="scroll-indicator__travel" />
        </span>
      </div>
    );
  },
);

export default ScrollIndicator;

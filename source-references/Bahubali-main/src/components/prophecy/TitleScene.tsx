"use client";

import { forwardRef } from "react";
import type { ProphecyVariant } from "@/lib/prophecy-config";

type Props = {
  id: string;
  text: string;
  variant: ProphecyVariant;
  className?: string;
};

/**
 * One monumental prophecy title. The text is split into word and character
 * spans so the orchestrator can drive handcrafted per-letter reveals, and each
 * variant renders its own decoration layer (volumetric light / rolling fog /
 * energy sweep + lens flare / expanding smoke). The last word is accented with
 * the blue spiritual gradient.
 */
const TitleScene = forwardRef<HTMLDivElement, Props>(function TitleScene(
  { id, text, variant, className },
  ref,
) {
  const words = text.split(" ");
  const lastIndex = words.length - 1;

  return (
    <div
      ref={ref}
      id={`ptitle-${id}`}
      className={`ptitle ptitle--${variant} ${className ?? ""}`}
    >
      {variant === "emerge" && <div className="ptitle-vlight" aria-hidden="true" />}
      {variant === "lightning" && <div className="ptitle-fogroll" aria-hidden="true" />}
      {variant === "dust" && (
        <>
          <div className="ptitle-flare" aria-hidden="true" />
        </>
      )}
      {variant === "thunder" && <div className="ptitle-smoke" aria-hidden="true" />}

      <div className="ptitle__text">
        {words.map((word, wi) => (
          <span
            key={wi}
            className={`ptitle__word${wi === lastIndex ? " ptitle__word--accent" : ""}`}
          >
            {variant === "dust" && wi === lastIndex && (
              <span className="ptitle__sweep" aria-hidden="true" />
            )}
            {[...word].map((ch, ci) => (
              <span key={ci} className="ptitle__char">
                {ch}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
});

export default TitleScene;

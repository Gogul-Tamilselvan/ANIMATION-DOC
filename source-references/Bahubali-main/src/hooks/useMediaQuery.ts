"use client";

import { useEffect, useState } from "react";

/** Subscribe to a CSS media query. Returns false during SSR / first paint. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/** Users who asked the OS to minimise motion. We drop the scroll-scrub for them. */
export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

/** Coarse pointer (touch). Used to disable the custom cursor. */
export const useIsTouch = () => useMediaQuery("(pointer: coarse)");

/** Phone / small-tablet viewports get the lighter video fallback instead of 13MB of frames. */
export const useIsMobile = () => useMediaQuery("(max-width: 768px)");

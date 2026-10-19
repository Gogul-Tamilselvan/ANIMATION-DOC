/**
 * Single GSAP entry-point. Registers ScrollTrigger exactly once and re-exports
 * the shared instances so every component animates against the same timeline.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Keep heavy scrubs stable and avoid mobile viewport-resize thrash.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

# Custom Cursor — original sequence

ID: fx-1c2e3dc9fe23

## Visual preview
[Open the original live scene](/p/Bahubali-main/). Trigger: Pointer interaction; see the original event handlers. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
A glowing blue two-part cursor: a crisp dot that tracks the pointer exactly and a softer ring that trails with an eased lerp. Hovering any interactive element (a, button, [data-cursor="hover"]) enlarges and brightens the ring.  Runs entirely on refs + a single rAF loop (no React state) so it never re-renders. Disabled on touch devices.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[Bahubali-main/src/components/hero/CustomCursor.tsx:1](../source-references/Bahubali-main/src/components/hero/CustomCursor.tsx) (through line 92). Original project metadata and licensing files are retained in source-references/Bahubali-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Bahubali-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Bahubali-main, source-references/Bahubali-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "next": "16.2.10",
  "react": "19.2.4",
  "react-dom": "19.2.4"
}
```

## Animation breakdown
1. A glowing blue two-part cursor: a crisp dot that tracks the pointer exactly and a softer ring that trails with an eased lerp. Hovering any interactive element (a, button, [data-cursor="hover"]) enlarges and brightens the ring.  Runs entirely on refs + a single rAF loop (no React state) so it never re-renders. Disabled on touch devices.

Source conditions: []
Related files: src/hooks/useMediaQuery.ts

## Reusable implementation
[Context player](../animations/pointer-physics/fx-1c2e3dc9fe23/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-1c2e3dc9fe23/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { useIsTouch } from "@/hooks/useMediaQuery";

/**
 * A glowing blue two-part cursor: a crisp dot that tracks the pointer exactly
 * and a softer ring that trails with an eased lerp. Hovering any interactive
 * element (a, button, [data-cursor="hover"]) enlarges and brightens the ring.
 *
 * Runs entirely on refs + a single rAF loop (no React state) so it never
 * re-renders. Disabled on touch devices.
 */
export default function CustomCursor() {
  const isTouch = useIsTouch();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isTouch) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };
    const onOver = (e: Event) => {
      const t = e.target as HTMLElement | null;
      const hovering = !!t?.closest?.('a, button, [data-cursor="hover"]');
      targetScale = hovering ? 1.9 : 1;
      ring.dataset.hover = hovering ? "true" : "false";
    };
    const onDown = () => (targetScale *= 0.7);
    const onUp = () => (targetScale = ring.dataset.hover === "true" ? 1.9 : 1);
    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      scale += (targetScale - scale) * 0.15;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-1c2e3dc9fe23/SKILL.md).

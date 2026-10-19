# use Raf — original sequence

ID: fx-1d63a1bb1eff

## Visual preview
[Open the original live scene](/p/AVENGERS-DOOMSDAY--main/). Trigger: Scroll position; reversible where the source maps progress. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
One shared requestAnimationFrame loop for every DOM-side overlay that needs to read `signals` each frame (flash, cracks, scroll cue, sound bars). Keeping a single rAF avoids a pile of competing loops.

Record type: motion / transition. Category: Scroll & storytelling / Scroll & storytelling.

## Original source and attribution
[AVENGERS-DOOMSDAY--main/lib/useRaf.ts:1](../source-references/AVENGERS-DOOMSDAY--main/lib/useRaf.ts) (through line 42). Original project metadata and licensing files are retained in source-references/AVENGERS-DOOMSDAY--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/AVENGERS-DOOMSDAY--main/ on the library server. To reuse the exact scene in another site, copy public/projects/AVENGERS-DOOMSDAY--main, source-references/AVENGERS-DOOMSDAY--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@react-three/drei": "^10.7.7",
  "@react-three/fiber": "^9.6.1",
  "@react-three/postprocessing": "^3.0.4",
  "framer-motion": "^12.42.2",
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "next": "16.2.11",
  "postprocessing": "^6.39.3",
  "react": "19.2.4",
  "react-dom": "19.2.4",
  "three": "^0.185.1",
  "zustand": "^5.0.14"
}
```

## Animation breakdown
1. One shared requestAnimationFrame loop for every DOM-side overlay that needs to read `signals` each frame (flash, cracks, scroll cue, sound bars). Keeping a single rAF avoids a pile of competing loops.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-1d63a1bb1eff/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-1d63a1bb1eff/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
"use client";

import { useEffect, useRef } from "react";

/**
 * One shared requestAnimationFrame loop for every DOM-side overlay that needs
 * to read `signals` each frame (flash, cracks, scroll cue, sound bars). Keeping
 * a single rAF avoids a pile of competing loops.
 */
type Cb = (t: number) => void;
const callbacks = new Set<Cb>();
let raf = 0;
let running = false;

function tick(t: number) {
  callbacks.forEach((cb) => cb(t));
  raf = requestAnimationFrame(tick);
}
function ensure() {
  if (!running && callbacks.size) {
    running = true;
    raf = requestAnimationFrame(tick);
  }
}

export function useRaf(cb: Cb) {
  const ref = useRef(cb);
  ref.current = cb;
  useEffect(() => {
    const fn: Cb = (t) => ref.current(t);
    callbacks.add(fn);
    ensure();
    return () => {
      callbacks.delete(fn);
      if (callbacks.size === 0) {
        cancelAnimationFrame(raf);
        running = false;
      }
    };
  }, []);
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
[Use the reproduction skill](../skills/fx-1d63a1bb1eff/SKILL.md).

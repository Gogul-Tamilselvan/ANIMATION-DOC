# Title Reveal — original sequence

ID: fx-a4c7c142c5cd

## Visual preview
[Open the original live scene](/p/AVENGERS-DOOMSDAY--main/). Trigger: Component mount or source timeline clock. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Section 7 — the AVENGERS: DOOMSDAY title reveal.  A fullscreen autoplay + loop cinematic video (muted · playsInline · no controls), object-fit cover — behaves like a cinematic background, not a player. It fades in as the timeline artwork exits; playback is gated to the section so it never restarts or flickers. Swap ASSETS.titleVideo to change it.

Record type: visual behavior. Category: Typography / Text & typography.

## Original source and attribution
[AVENGERS-DOOMSDAY--main/components/overlays/TitleReveal.tsx:1](../source-references/AVENGERS-DOOMSDAY--main/components/overlays/TitleReveal.tsx) (through line 79). Original project metadata and licensing files are retained in source-references/AVENGERS-DOOMSDAY--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, JavaScript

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
1. Section 7 — the AVENGERS: DOOMSDAY title reveal.  A fullscreen autoplay + loop cinematic video (muted · playsInline · no controls), object-fit cover — behaves like a cinematic background, not a player. It fades in as the timeline artwork exits; playback is gated to the section so it never restarts or flickers. Swap ASSETS.titleVideo to change it.

Source conditions: []
Related files: components/overlays/title.module.css

## Reusable implementation
[Context player](../animations/typography/fx-a4c7c142c5cd/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-a4c7c142c5cd/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { signals } from "@/lib/signals";
import { ASSETS } from "@/lib/constants";
import { useRaf } from "@/lib/useRaf";
import styles from "./title.module.css";

/**
 * Section 7 — the AVENGERS: DOOMSDAY title reveal.
 *
 * A fullscreen autoplay + loop cinematic video (muted · playsInline · no
 * controls), object-fit cover — behaves like a cinematic background, not a
 * player. It fades in as the timeline artwork exits; playback is gated to the
 * section so it never restarts or flickers. Swap ASSETS.titleVideo to change it.
 */
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export default function TitleReveal() {
  const layerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
    }
  }, []);

  useRaf(() => {
    const t = signals.title;
    const layer = layerRef.current;
    const v = videoRef.current;
    if (!layer) return;

    // play while the section is (near) visible — resumes, never restarts
    if (v) {
      if (t > 0.006 && v.paused) v.play().catch(() => {});
      else if (t < 0.002 && !v.paused) v.pause();
    }

    if (t <= 0.0008) {
      if (layer.style.visibility !== "hidden") layer.style.visibility = "hidden";
      return;
    }
    layer.style.visibility = "visible";
    layer.style.opacity = smoothstep(0, 0.18, t).toFixed(3);
  });

  return (
    <div className="title-layer" ref={layerRef} style={{ opacity: 0, visibility: "hidden" }} aria-hidden>
      <video
        ref={(el) => {
          if (el) {
            el.muted = true;
            el.playsInline = true;
          }
          videoRef.current = el;
        }}
        className={styles.video}
        src={ASSETS.titleVideo}
        poster={ASSETS.titlePoster}
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
      />
      <span className={styles.vignette} />
    </div>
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
[Use the reproduction skill](../skills/fx-a4c7c142c5cd/SKILL.md).

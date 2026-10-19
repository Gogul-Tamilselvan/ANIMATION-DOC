# Camera Rig — original sequence

ID: fx-7dc158bae0b0

## Visual preview
[Open the original live scene](/p/AVENGERS-DOOMSDAY--main/). Trigger: Pointer interaction; see the original event handlers. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Cinematic camera. Stays anchored ~6u back and sells motion through:  - pointer parallax (the scene leans with the cursor)  - additive shake driven by lightning strikes / the detonation  - a subtle forward dolly for the portal dive + scroll push The camera never physically flies through geometry — the portal rushes the lens instead — which keeps the fullscreen video planes perfectly framed.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[AVENGERS-DOOMSDAY--main/components/webgl/CameraRig.tsx:1](../source-references/AVENGERS-DOOMSDAY--main/components/webgl/CameraRig.tsx) (through line 58). Original project metadata and licensing files are retained in source-references/AVENGERS-DOOMSDAY--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, React Three Fiber, Three.js, JavaScript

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
1. Cinematic camera. Stays anchored ~6u back and sells motion through:  - pointer parallax (the scene leans with the cursor)  - additive shake driven by lightning strikes / the detonation  - a subtle forward dolly for the portal dive + scroll push The camera never physically flies through geometry — the portal rushes the lens instead — which keeps the fullscreen video planes perfectly framed.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-7dc158bae0b0/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-7dc158bae0b0/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { signals } from "@/lib/signals";

const target = new THREE.Vector3();

/**
 * Cinematic camera. Stays anchored ~6u back and sells motion through:
 *  - pointer parallax (the scene leans with the cursor)
 *  - additive shake driven by lightning strikes / the detonation
 *  - a subtle forward dolly for the portal dive + scroll push
 * The camera never physically flies through geometry — the portal rushes the
 * lens instead — which keeps the fullscreen video planes perfectly framed.
 */
export default function CameraRig() {
  useFrame((state) => {
    const cam = state.camera;
    const t = signals.time;
    const shake = signals.shake;

    const sx = (Math.sin(t * 54.0) + Math.sin(t * 97.3)) * 0.5 * shake * 0.4;
    const sy = (Math.cos(t * 61.0) + Math.sin(t * 88.7)) * 0.5 * shake * 0.4;

    // Section 2 (showcase): a gentle push-in + slow cinematic drift + a touch
    // more parallax so the character section feels alive.
    const sc = signals.showcase;
    const driftX = Math.sin(t * 0.17) * 0.5 * sc;
    const driftY = Math.cos(t * 0.13) * 0.26 * sc;

    // Section 4 (reel): the atmosphere pans gently with the horizontal travel.
    // Section 5 (finale): a slow breathing float + a touch of push-in.
    const fin = signals.finale;
    const reelAmt = signals.reel * (1 - fin);
    const reelPan = Math.sin(t * 0.12) * 0.35 * reelAmt;
    const finFloatX = Math.sin(t * 0.09) * 0.18 * fin;
    const finFloatY = Math.cos(t * 0.11) * 0.12 * fin;

    const tx = signals.mx * (0.7 + sc * 0.5 + reelAmt * 0.2) + sx + driftX + reelPan + finFloatX;
    const ty = signals.my * (0.5 + sc * 0.3) + sy + driftY + sc * 0.12 + finFloatY;
    const tz = 6 - signals.dolly * 1.7 - sc * 1.1 - fin * 0.7;

    cam.position.x += (tx - cam.position.x) * 0.06;
    cam.position.y += (ty - cam.position.y) * 0.06;
    cam.position.z += (tz - cam.position.z) * 0.07;

    target.set(signals.mx * -0.22 + driftX * 0.5, signals.my * -0.16 + sc * 0.08, 0);
    cam.lookAt(target);

    // roll from shake, applied after lookAt
    const roll = shake * Math.sin(t * 40.0) * 0.03;
    cam.rotateZ(roll);
  });

  return null;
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
[Use the reproduction skill](../skills/fx-7dc158bae0b0/SKILL.md).

# Volumetric Fog — original sequence

ID: fx-1c8e3d6eb39d

## Visual preview
[Open the original live scene](/p/AVENGERS-DOOMSDAY--main/). Trigger: Component mount or source timeline clock. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Fake-volumetric atmosphere. Camera-facing fbm planes at several depths — dark smoke bodies for occlusion + additive green haze for the "volumetric lighting". A radial fade hides the plane edges so it reads as boundless fog. Lightning flashes and the storm energy pump the brightness.

Record type: motion / transition. Category: WebGL & shaders / WebGL & shaders.

## Original source and attribution
[AVENGERS-DOOMSDAY--main/components/webgl/VolumetricFog.tsx:1](../source-references/AVENGERS-DOOMSDAY--main/components/webgl/VolumetricFog.tsx) (through line 123). Original project metadata and licensing files are retained in source-references/AVENGERS-DOOMSDAY--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, React Three Fiber, Three.js, WebGL, GLSL, JavaScript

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
1. Fake-volumetric atmosphere. Camera-facing fbm planes at several depths — dark smoke bodies for occlusion + additive green haze for the "volumetric lighting". A radial fade hides the plane edges so it reads as boundless fog. Lightning flashes and the storm energy pump the brightness.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-1c8e3d6eb39d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-1c8e3d6eb39d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GLSL_SIMPLEX, GLSL_FBM } from "@/lib/glsl";
import { signals } from "@/lib/signals";

type LayerCfg = {
  z: number;
  w: number;
  h: number;
  scale: number;
  speed: number;
  opacity: number;
  additive: boolean;
  color: string;
  color2: string;
  seed: number;
};

const LAYERS: LayerCfg[] = [
  // All additive green haze — the canvas is transparent over the video, so a
  // dark (normal-blend) layer would obscure the footage. Additive only adds glow.
  { z: -7, w: 46, h: 28, scale: 2.1, speed: 0.5, opacity: 0.18, additive: true, color: "#063a27", color2: "#0e6b47", seed: 0.0 },
  { z: -4, w: 38, h: 24, scale: 2.6, speed: 0.85, opacity: 0.15, additive: true, color: "#0a5236", color2: "#18a06e", seed: 3.1 },
  { z: -1.5, w: 30, h: 19, scale: 3.2, speed: 1.2, opacity: 0.12, additive: true, color: "#0a6b45", color2: "#2bd694", seed: 6.2 },
];

/**
 * Fake-volumetric atmosphere. Camera-facing fbm planes at several depths —
 * dark smoke bodies for occlusion + additive green haze for the "volumetric
 * lighting". A radial fade hides the plane edges so it reads as boundless fog.
 * Lightning flashes and the storm energy pump the brightness.
 */
export default function VolumetricFog() {
  const group = useMemo(() => {
    const g = new THREE.Group();
    for (const cfg of LAYERS) {
      const geo = new THREE.PlaneGeometry(cfg.w, cfg.h, 1, 1);
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: cfg.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uEnergy: { value: 0 },
          uFlash: { value: 0 },
          uCollapse: { value: 0 },
          uOpacity: { value: cfg.opacity },
          uScale: { value: cfg.scale },
          uSpeed: { value: cfg.speed },
          uSeed: { value: cfg.seed },
          uColor: { value: new THREE.Color(cfg.color) },
          uColor2: { value: new THREE.Color(cfg.color2) },
          uAdditive: { value: cfg.additive ? 1 : 0 },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
        `,
        fragmentShader: /* glsl */ `
          precision highp float;
          varying vec2 vUv;
          uniform float uTime, uEnergy, uFlash, uCollapse, uOpacity, uScale, uSpeed, uSeed, uAdditive;
          uniform vec3 uColor, uColor2;
          ${GLSL_SIMPLEX}
          ${GLSL_FBM}
          void main(){
            vec2 uv = vUv;
            float t = uTime * 0.06 * uSpeed;
            vec3 p = vec3(uv * uScale, uSeed + t);
            p.x += t * 0.6;
            float n = fbm(p) * 0.5 + 0.5;
            float wisp = pow(n, 1.5);

            vec2 c = uv - 0.5;
            float fall = smoothstep(0.6, 0.08, length(c));

            float bright = 0.11 + uEnergy * 0.42 + uFlash * 0.55 + uCollapse * 0.32;
            vec3 col = mix(uColor, uColor2, n) * bright;

            float a = wisp * fall * uOpacity * (0.4 + uEnergy * 0.32 + uFlash * 0.5);
            // additive layers should not darken — clamp their floor
            if(uAdditive > 0.5) a = max(a, 0.0);
            gl_FragColor = vec4(col, a);
          }
        `,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.z = cfg.z;
      // dark smoke sits behind the dust (0); additive haze glows in front (2)
      mesh.renderOrder = cfg.additive ? 2 : 0;
      g.add(mesh);
    }
    return g;
  }, []);

  useEffect(() => {
    const g = group;
    return () => {
      g.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        (m.material as THREE.Material)?.dispose?.();
      });
    };
  }, [group]);

  useFrame(() => {
    for (const child of group.children) {
      const u = ((child as THREE.Mesh).material as THREE.ShaderMaterial).uniforms;
      u.uTime.value = signals.time;
      u.uEnergy.value = signals.energy;
      u.uFlash.value = signals.flash;
      u.uCollapse.value = signals.collapse;
    }
  });

  return <primitive object={group} />;
}

```

## Customization
- `speed: number`
- `speed: 0.5`
- `speed: 0.85`
- `speed: 1.2`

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
[Use the reproduction skill](../skills/fx-1c8e3d6eb39d/SKILL.md).

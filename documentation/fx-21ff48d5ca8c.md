# Procedural Doom rise, breath, cape and emissive pulses

ID: fx-21ff48d5ca8c

## Visual preview
[Open the original live scene](/p/AVENGERS-DOOMSDAY--main/). Trigger: Pointer interaction; see the original event handlers. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Original primitive-built hooded model rises from bottom, breathes and turns toward pointer/scroll. Cape vertices carry travelling waves, eye/base accents pulse green. Source itself labels the model placeholder.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[AVENGERS-DOOMSDAY--main/components/webgl/showcase/DoomModel.tsx:174](../source-references/AVENGERS-DOOMSDAY--main/components/webgl/showcase/DoomModel.tsx) (through line 225). Original project metadata and licensing files are retained in source-references/AVENGERS-DOOMSDAY--main. No new license is granted for source, brands, fonts or media.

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
1. Original primitive-built hooded model rises from bottom, breathes and turns toward pointer/scroll. Cape vertices carry travelling waves, eye/base accents pulse green. Source itself labels the model placeholder.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-21ff48d5ca8c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-21ff48d5ca8c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
  useFrame((_, dt) => {
    const s = signals.showcase;
    group.visible = s > 0.001;
    if (!group.visible) return;
    const t = signals.time;

    // rise from the bottom as Section 2 enters
    const rise = THREE.MathUtils.smoothstep(s, 0, 0.24);
    const targetY = THREE.MathUtils.lerp(-6.2, -1.42, rise);
    group.position.y += (targetY - group.position.y) * Math.min(1, dt * 6);
    const sc = 0.85 + rise * 0.15;
    group.scale.setScalar(sc);

    // idle: breathing + a slight turn toward the cursor + slow sway + a subtle
    // scroll-driven rotation so the model turns as the user scrolls the section.
    const breathe = 1 + Math.sin(t * 1.1) * 0.012;
    group.scale.y = sc * breathe;
    const lookX = signals.mx * 0.28;
    const scrollTurn = s * 0.8; // ~46° across the section
    group.rotation.y += (lookX + scrollTurn + Math.sin(t * 0.25) * 0.08 - group.rotation.y) * Math.min(1, dt * 2.5);
    group.rotation.x = -signals.my * 0.06 + Math.sin(t * 0.4) * 0.015;

    // pulsing green accents
    const pulse = 1.8 + Math.sin(t * 2.2) * 0.7;
    if (eyesRef.current) eyesRef.current.emissiveIntensity = pulse + 0.6;
    if (emblemRef.current) emblemRef.current.emissiveIntensity = pulse;
    if (baseRef.current) {
      const bm = baseRef.current.material as THREE.MeshBasicMaterial;
      bm.opacity = 0.35 + Math.sin(t * 1.6) * 0.12 + rise * 0.15;
      baseRef.current.scale.setScalar(1 + Math.sin(t * 0.9) * 0.04);
    }

    // cape sway — travelling cloth wave
    const cape = capeRef.current;
    const base = capeBase.current;
    if (cape && base) {
      const p = cape.geometry.attributes.position as THREE.BufferAttribute;
      const arr = p.array as Float32Array;
      for (let i = 0; i < p.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];
        const bz = base[i * 3 + 2];
        const ny = (by + 1.25) / 2.5;
        const wave = Math.sin(t * 1.6 + by * 2.2 + bx * 1.5) * (1 - ny) * 0.14;
        arr[i * 3] = bx + wave * 0.3;
        arr[i * 3 + 2] = bz + wave;
      }
      p.needsUpdate = true;
    }
  });

  return <primitive object={group} />;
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
[Use the reproduction skill](../skills/fx-21ff48d5ca8c/SKILL.md).

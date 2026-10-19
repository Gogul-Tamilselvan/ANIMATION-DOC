# Prophecy dust and energy title

ID: fx-fa8a5b4bf762

## Visual preview
[Open the original live scene](/p/Bahubali-main/). Trigger: Component mount or source timeline clock. Target: .prophecy-title. Status: target absent in tested states.

## Description
Random-order .36 total character stagger resolves x/y/scale, flare sweeps -120→120 with yoyo, energy sweep lights then random letters disperse into blur and 1.08 scale.

Record type: visual behavior. Category: Canvas & particles / Atmosphere & particles.

## Original source and attribution
[Bahubali-main/src/components/prophecy/Prophecy.tsx:75](../source-references/Bahubali-main/src/components/prophecy/Prophecy.tsx) (through line 85). Original project metadata and licensing files are retained in source-references/Bahubali-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, requestAnimationFrame, JavaScript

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
1. Random-order .36 total character stagger resolves x/y/scale, flare sweeps -120→120 with yoyo, energy sweep lights then random letters disperse into blur and 1.08 scale.
2. tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, xPercent: 0, yPercent: 0, ease: "power2.out", duration: 0.42, stagger: { amount: 0.36, from: "random" } }, 0.05);
3. tl.fromTo(flare, { xPercent: -120, autoAlpha: 0 }, { xPercent: 120, autoAlpha: 0.85, ease: "sine.inOut", duration: 0.4, yoyo: true, repeat: 1 }, 0.22);
4. tl.to(sweep, { autoAlpha: 1, duration: 0.2 }, 0.4);
5. tl.to(chars, { autoAlpha: 0, filter: "blur(12px)", scale: 1.08, ease: "power2.in", duration: 0.26, stagger: { amount: 0.14, from: "random" } }, 0.72);
6. tl.to([flare, sweep], { autoAlpha: 0, duration: 0.2 }, 0.76);

Source conditions: []
Related files: src/components/duel/LightningLayer.tsx, src/components/prophecy/ProphecyAtmosphere.tsx, src/components/prophecy/TitleScene.tsx, src/hooks/useMediaQuery.ts, src/lib/audio-cues.ts, src/lib/gsap.ts, src/lib/prophecy-config.ts, src/lib/useIsomorphicLayoutEffect.ts

## Reusable implementation
[Context player](../animations/canvas-particles/fx-fa8a5b4bf762/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-fa8a5b4bf762/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
          const flare = sel(".ptitle-flare");
          const sweep = sel(".ptitle__sweep");
          tl.set(chars, { autoAlpha: 0, filter: "blur(16px)", scale: 0.55, xPercent: () => rand(-45, 45), yPercent: () => rand(-35, 35) });
          tl.set(flare, { autoAlpha: 0, xPercent: -120 });
          tl.set(sweep, { autoAlpha: 0 });
          tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, xPercent: 0, yPercent: 0, ease: "power2.out", duration: 0.42, stagger: { amount: 0.36, from: "random" } }, 0.05);
          tl.fromTo(flare, { xPercent: -120, autoAlpha: 0 }, { xPercent: 120, autoAlpha: 0.85, ease: "sine.inOut", duration: 0.4, yoyo: true, repeat: 1 }, 0.22);
          tl.to(sweep, { autoAlpha: 1, duration: 0.2 }, 0.4);
          tl.to(chars, { autoAlpha: 0, filter: "blur(12px)", scale: 1.08, ease: "power2.in", duration: 0.26, stagger: { amount: 0.14, from: "random" } }, 0.72);
          tl.to([flare, sweep], { autoAlpha: 0, duration: 0.2 }, 0.76);
        } else {
```

## Customization
- `ease: "power2.out"`
- `duration: 0.42`
- `stagger: { amount: 0.36`
- `ease: "sine.inOut"`
- `duration: 0.4`
- `duration: 0.2 `
- `ease: "power2.in"`
- `duration: 0.26`
- `stagger: { amount: 0.14`
- `duration: 0.2 `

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
[Use the reproduction skill](../skills/fx-fa8a5b4bf762/SKILL.md).

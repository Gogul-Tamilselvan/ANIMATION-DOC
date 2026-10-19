# Animated Face · blink

ID: fx-c22fcbb6c635

## Visual preview
[Open the original live scene](/p/Project1-main/). Trigger: Mount, timeline, or component state. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Animated Face · blink. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Pointer & physics / Button and cursor effects.

## Original source and attribution
[Project1-main/src/components/hero/AnimatedFace.tsx:41](../source-references/Project1-main/src/components/hero/AnimatedFace.tsx) (through line 71). Original project metadata and licensing files are retained in source-references/Project1-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, React

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Project1-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Project1-main, source-references/Project1-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.9.0",
  "lenis": "^1.2.3",
  "next": "^15.3.0",
  "react": "^19.1.0",
  "react-dom": "^19.1.0"
}
```

## Animation breakdown
1. /* ---------------------------------------------------------------- blink */
  useEffect(() => {
    if (reduced) return
    const timers: ReturnType<typeof setTimeout>[] = []

    const shut = (then: () => void) => {
      setBlink(true)
      timers.push(
        setTimeout(() => {
          setBlink(false)
          timers.push(setTimeout(then, 130))
        }, 78),
      )
    }

    const schedule = () => {
      timers.push(
        setTimeout(
          () => {
            if (Math.random() < 0.22) shut(() => shut(schedule))
            else shut(schedule)
          },
          3200 + Math.random() * 4600,
        ),
      )
    }

  

Source conditions: []
Related files: @/config/assets, @/lib/motion, ./faceGeometry, @/lib/hooks

## Reusable implementation
[Context player](../animations/pointer-physics/fx-c22fcbb6c635/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-c22fcbb6c635/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
  /* ---------------------------------------------------------------- blink */
  useEffect(() => {
    if (reduced) return
    const timers: ReturnType<typeof setTimeout>[] = []

    const shut = (then: () => void) => {
      setBlink(true)
      timers.push(
        setTimeout(() => {
          setBlink(false)
          timers.push(setTimeout(then, 130))
        }, 78),
      )
    }

    const schedule = () => {
      timers.push(
        setTimeout(
          () => {
            if (Math.random() < 0.22) shut(() => shut(schedule))
            else shut(schedule)
          },
          3200 + Math.random() * 4600,
        ),
      )
    }

    timers.push(setTimeout(() => shut(schedule), cue.firstBlink * 1000))
    return () => timers.forEach(clearTimeout)
  }, [reduced])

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

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-c22fcbb6c635/SKILL.md).

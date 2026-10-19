# Spring scroll parallax wrapper

ID: fx-07e1dbe8d2bb

## Visual preview
[Open the original live scene](/extracted/index.html?index=1). Trigger: Pointer / viewport / scroll according to component. Target: scene-level / no safe unique DOM selector. Status: isolated component verified (demo props).

## Description
Section scroll progress maps to positive and negative configurable speed with spring smoothing.

Record type: motion / transition. Category: Parallax and depth / Parallax and depth.

## Original source and attribution
[R-VERIE-A-Waking-Dream-main/src/components/motion/Parallax.tsx:22](../source-references/R-VERIE-A-Waking-Dream-main/src/components/motion/Parallax.tsx) (through line 39). Original project metadata and licensing files are retained in source-references/R-VERIE-A-Waking-Dream-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Framer Motion

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /extracted/index.html?index=1 on the library server. To reuse the exact scene in another site, copy public/projects/R-VERIE-A-Waking-Dream-main, source-references/R-VERIE-A-Waking-Dream-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.1.1",
  "framer-motion": "^11.3.24",
  "lenis": "^1.1.14",
  "next": "^14.2.35",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "tailwind-merge": "^2.5.2"
}
```

## Animation breakdown
1. Section scroll progress maps to positive and negative configurable speed with spring smoothing.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/parallax-and-depth/fx-07e1dbe8d2bb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/parallax-and-depth/fx-07e1dbe8d2bb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export function Parallax({ children, speed = 80, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const y = useSpring(rawY, { stiffness: 120, damping: 30, mass: 0.6 });

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y: reduceMotion ? 0 : y }}>{children}</motion.div>
    </div>
  );
}
```

## Customization
- `speed = 80`
- `stiffness: 120`
- `damping: 30`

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
[Use the reproduction skill](../skills/fx-07e1dbe8d2bb/SKILL.md).

## Standalone original component

Install react,framer-motion,clsx,tailwind-merge; copy whole extracted project src closure. Import named/default export as documented. No original assets required.

```tsx
import {Parallax} from './components/extracted/R-VERIE-A-Waking-Dream-main/src/components/motion/Parallax.tsx';
<Parallax {...{"speed": 100}}>Your content</Parallax>
```

Original props:

```tsx
type ParallaxProps = {
  children: ReactNode;
  /**
   * Travel distance in pixels across the scroll range. Positive moves the
   * element up as you scroll down (classic parallax); negative reverses it.
   */
  speed?: number;
  className?: string;
}
```

Utility CSS only: relative,flex,flex-wrap,inline-flex,inline-block,overflow-hidden,align-bottom,will-change-transform,whitespace-nowrap,mr-[0.28em],mt-[0.1em]. Include Tailwind or equivalent supplied preview rules.

Original behavior retained: Magnetic and Parallax inspect prefers-reduced-motion. Other extracted primitives lack an explicit reduced-motion switch; application integrators should wrap or configure them to match their accessibility policy.

Unmount/remount exercised in browser with subsequent scroll/pointer input and no page errors; Framer Motion owns internal spring, scroll and in-view subscriptions.

Original R-VERIE-A-Waking-Dream-main/src/components/motion/Parallax.tsx; retain source comments and project licensing/attribution. No new license is asserted.

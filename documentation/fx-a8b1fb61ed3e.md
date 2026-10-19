# Masked staggered text reveal

ID: fx-a8b1fb61ed3e

## Visual preview
[Open the original live scene](/extracted/index.html?index=3). Trigger: Pointer / viewport / scroll according to component. Target: scene-level / no safe unique DOM selector. Status: isolated component verified (demo props).

## Description
Split text into lines/words inside clipping wrappers and stagger their upward reveal.

Record type: motion / transition. Category: Typography / Text and typography.

## Original source and attribution
[R-VERIE-A-Waking-Dream-main/src/components/motion/TextReveal.tsx:23](../source-references/R-VERIE-A-Waking-Dream-main/src/components/motion/TextReveal.tsx) (through line 76). Original project metadata and licensing files are retained in source-references/R-VERIE-A-Waking-Dream-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Framer Motion

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /extracted/index.html?index=3 on the library server. To reuse the exact scene in another site, copy public/projects/R-VERIE-A-Waking-Dream-main, source-references/R-VERIE-A-Waking-Dream-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
1. Split text into lines/words inside clipping wrappers and stagger their upward reveal.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-a8b1fb61ed3e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-a8b1fb61ed3e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export function TextReveal({
  text,
  as = "span",
  split = "word",
  delay = 0,
  stagger = 0.06,
  amount = 0.6,
  repeat = false,
  className,
}: TextRevealProps) {
  const MotionTag = (motion as unknown as Record<string, ElementType>)[
    typeof as === "string" ? as : "div"
  ];
  const tokens = split === "word" ? text.split(" ") : text.split("");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const child: Variants = {
    hidden: { y: "115%" },
    visible: {
      y: "0%",
      transition: { duration: 0.9, ease: ease.expoOut },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: !repeat, amount }}
      aria-label={text}
    >
      {tokens.map((token, i) => (
        <span
          key={`${token}-${i}`}
          className="inline-flex overflow-hidden align-bottom"
          aria-hidden="true"
        >
          <motion.span variants={child} className="inline-block will-change-transform">
            {token === " " ? " " : token}
          </motion.span>
          {split === "word" && i < tokens.length - 1 ? " " : null}
        </span>
      ))}
    </MotionTag>
  );
}
```

## Customization
- `delay = 0`
- `stagger = 0.06`
- `duration: 0.9`
- `ease: ease.expoOut `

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
[Use the reproduction skill](../skills/fx-a8b1fb61ed3e/SKILL.md).

## Standalone original component

Install react,framer-motion,clsx,tailwind-merge; copy whole extracted project src closure. Import named/default export as documented. No original assets required.

```tsx
import {TextReveal} from './components/extracted/R-VERIE-A-Waking-Dream-main/src/components/motion/TextReveal.tsx';
<TextReveal {...{"text": "Original masked words in motion", "split": "word", "repeat": true}} />
```

Original props:

```tsx
type TextRevealProps = {
  text: string;
  as?: ElementType;
  /** Split by word (default) or by character for finer control. */
  split?: "word" | "char";
  delay?: number;
  stagger?: number;
  amount?: number;
  repeat?: boolean;
  className?: string;
}
```

Utility CSS only: relative,flex,flex-wrap,inline-flex,inline-block,overflow-hidden,align-bottom,will-change-transform,whitespace-nowrap,mr-[0.28em],mt-[0.1em]. Include Tailwind or equivalent supplied preview rules.

Original behavior retained: Magnetic and Parallax inspect prefers-reduced-motion. Other extracted primitives lack an explicit reduced-motion switch; application integrators should wrap or configure them to match their accessibility policy.

Unmount/remount exercised in browser with subsequent scroll/pointer input and no page errors; Framer Motion owns internal spring, scroll and in-view subscriptions.

Original R-VERIE-A-Waking-Dream-main/src/components/motion/TextReveal.tsx; retain source comments and project licensing/attribution. No new license is asserted.

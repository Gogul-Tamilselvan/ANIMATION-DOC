---
name: fx-57f71dcdb528
description: "Recreate Gallery Section · Card from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Gallery Section · Card

Use the [implementation guide](../../documentation/fx-57f71dcdb528.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/GallerySection.tsx) around lines 18–102; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const y = useTransform(journey, (s) => (s - centreS) * card.depth * -26)
- const reveal = useTransform(journey, (s) => ramp(centreS - 0.85, centreS - 0.4, s))
- const imgY = useTransform(reveal, (r) => `${(1 - r) * 104}%`)
- const captionIn = useTransform(journey, (s) => ramp(centreS - 0.55, centreS - 0.28, s))
- const captionY = useTransform(captionIn, (a) => (1 - a) * 10)
- willChange: 'transform',
- '--float-duration': `${card.duration}s`,
- '--float-delay': `${card.delay}s`,
- className="overflow-hidden rounded-[0.7vw] shadow-[0_18px_50px_-18px_rgba(0,0,0,0.85)]"
- style={{ aspectRatio: `${card.ratio}`, transform: `rotate(${card.tilt}deg)` }}
- style={{ y: imgY, opacity: reveal, willChange: 'transform, opacity' }}
- style={{ opacity: captionIn, y: captionY }}

Keep the original Framer Motion / Canvas 2D / WebGL / Three.js / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-57f71dcdb528/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

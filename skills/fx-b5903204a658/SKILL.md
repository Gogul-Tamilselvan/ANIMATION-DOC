---
name: fx-b5903204a658
description: "Recreate Reel Section · Card from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reel Section · Card

Use the [implementation guide](../../documentation/fx-b5903204a658.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/ReelSection.tsx) around lines 63–110; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const pos = useTransform(loop, (l) => {
- const x = useTransform(pos, (p) => start - p)
- const y = useTransform(x, (px) => arcY(arc, (px + width / 2) / vw, vh))
- const rotate = useTransform(x, (px) => arcAngle(arc, (px + width / 2) / vw, vw, vh) + card.skew)
- style={{ x, y, willChange: 'transform' }}
- className="-translate-y-1/2 overflow-hidden rounded-[1.4vw] shadow-[0_10px_30px_-14px_rgba(31,33,38,0.35)]"

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-b5903204a658/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-0fa3931934b6
description: "Recreate Finale Section · Finale Section from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Finale Section · Finale Section

Use the [implementation guide](../../documentation/fx-0fa3931934b6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/FinaleSection.tsx) around lines 36–167; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const arrival = useTransform(journey, (s) => ramp(ft - 0.75, ft - 0.05, s))
- const canvasY = useTransform(arrival, (a) => (1 - a) * 60)
- opacity: arrival,
- className="label group absolute left-1/2 z-[30] flex -translate-x-1/2 items-center rounded-full bg-[#111113] text-white transition-colors duration-500 hover:bg-[#33343a]"
- className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
- strokeWidth={1.8}
- className="label flex items-center text-[#4c4e53] transition-opacity duration-300 hover:opacity-55"
- className="-translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[0.9cqw] shadow-[0_1.2cqw_3cqw_rgba(0,0,0,0.28)]"
- style={{ aspectRatio: `${card.ratio}`, transform: `rotate(${card.rot}deg)` }}

Keep the original Framer Motion / Canvas 2D / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-0fa3931934b6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

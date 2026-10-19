---
name: fx-d7cf31ccc3a7
description: "Recreate Pinned perfume bottle ritual from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pinned perfume bottle ritual

Use the [implementation guide](../../documentation/fx-d7cf31ccc3a7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/page.tsx) around lines 489–549; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer. Target: `.signature`.

- Desktop min800px pin choreographs bottle y-25 rotate5 scale1.06 with background xPercent8 and copy y-35 over2.2 normalized timeline.

Keep the original React / GSAP / ScrollTrigger / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-d7cf31ccc3a7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

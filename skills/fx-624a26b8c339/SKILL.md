---
name: fx-624a26b8c339
description: "Recreate Glass card gold and sky hover glow from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Glass card gold and sky hover glow

Use the [implementation guide](../../documentation/fx-624a26b8c339.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/ui/GlassCard.tsx) around lines 21–60; the excerpt alone may depend on its surrounding state.

Trigger: Hover / press / loading / continuous. 

- Card lifts8px over.5s, gold/sky radial glow fades700ms, border/shadow transition600ms.

Keep the original React / Framer Motion / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-624a26b8c339/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

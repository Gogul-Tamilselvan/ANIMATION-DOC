---
name: fx-ddaef19d931d
description: "Recreate Closing perfume landscape zoom settle from velora-main using the preserved source implementation. Use when this exact effect is requested."
---

# Closing perfume landscape zoom settle

Use the [implementation guide](../../documentation/fx-ddaef19d931d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-main/app/page.tsx) around lines 373–458; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `.closing-image`.

- Closing image scale1.2→1 with scrub1 across top-bottom to bottom-bottom.

Keep the original React / GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth/fx-ddaef19d931d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

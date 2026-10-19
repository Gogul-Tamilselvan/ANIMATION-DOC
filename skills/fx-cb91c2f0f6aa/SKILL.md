---
name: fx-cb91c2f0f6aa
description: "Recreate booking — original sequence from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# booking — original sequence

Use the [implementation guide](../../documentation/fx-cb91c2f0f6aa.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/booking.js) around lines 1–133; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-close-dialog], [data-book-call]`.

- Original authored booking motion and interactions. Inspect the attached complete source, local imports and styles together.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-cb91c2f0f6aa/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-d438d46ea73f
description: "Recreate .dany warm visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dany warm visual treatment

Use the [implementation guide](../../documentation/fx-d438d46ea73f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/dany.css) around lines 24–34; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.dany-warm`.

- radial-gradient(78% 60% at 50% 106%, rgba(255, 148, 54, 0.5), rgba(190, 84, 20, 0.16) 46%, transparent 74%),
- radial-gradient(60% 46% at 50% -8%, rgba(255, 196, 110, 0.28), transparent 70%);
- mix-blend-mode: screen;
- opacity: var(--dany-warm);
- will-change: opacity;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d438d46ea73f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-f115223ba375
description: "Recreate #mobile Nav visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# #mobile Nav visual treatment

Use the [implementation guide](../../documentation/fx-f115223ba375.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 2186–2208; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `#mobileNav`.

- radial-gradient(88% 42% at 50% -4%, var(--mn-ivory-hi) 0%, rgba(251, 246, 236, 0) 64%),
- linear-gradient(172deg, #F7F1E6 0%, var(--mn-ivory) 46%, var(--mn-ivory-lo) 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth-effects/fx-f115223ba375/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

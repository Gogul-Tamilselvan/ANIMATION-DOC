---
name: fx-8185487ee509
description: "Recreate .related-logo img interaction from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# .related-logo img interaction

Use the [implementation guide](../../documentation/fx-8185487ee509.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 56–56; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.related-logo img`.

- .related-logo img { width:calc(var(--w) * 1px * var(--logo-scale));height:calc(var(--h) * 1px * var(--logo-scale));object-fit:contain;transition:transform .5s cubic-bezier(.2,.8,.2,1) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-8185487ee509/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

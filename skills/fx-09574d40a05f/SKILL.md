---
name: fx-09574d40a05f
description: "Recreate .pill interaction from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pill interaction

Use the [implementation guide](../../documentation/fx-09574d40a05f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.pill`.

- .pill { display:inline-flex;align-items:center;justify-content:space-between;gap:24px;min-height:51px;padding:6px 7px 6px 22px;border-radius:100px;font-size:.78rem;font-weight:600;white-space:nowrap;transition:background .25s,transform .25s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-09574d40a05f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

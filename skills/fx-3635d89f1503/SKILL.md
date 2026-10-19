---
name: fx-3635d89f1503
description: "Recreate .integration-tile interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .integration-tile interaction

Use the [implementation guide](../../documentation/fx-3635d89f1503.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 8–8; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.integration-tile`.

- .integration-tile { width:105px;height:100px;padding:20px 13px 12px;border:1px solid #e9ecf2;border-radius:14px;background:#fff;transform:rotate(var(--tilt));display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;box-shadow:0 5px 8px #0c347405;transition:transform .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-3635d89f1503/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

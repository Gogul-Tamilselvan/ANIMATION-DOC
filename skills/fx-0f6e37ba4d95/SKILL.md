---
name: fx-0f6e37ba4d95
description: "Recreate .footer-glow interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .footer-glow interaction

Use the [implementation guide](../../documentation/fx-0f6e37ba4d95.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 542–543; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.footer-glow`.

- .footer-glow { position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: 0; transition: opacity .5s; background: radial-gradient(540px circle at var(--mx, 50%) var(--my, 50%), rgb(44 156 250 / .24), transparent 62%) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-0f6e37ba4d95/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

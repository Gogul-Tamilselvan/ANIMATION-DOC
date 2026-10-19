---
name: fx-07764d5d221e
description: "Recreate .mobile-menu nav a interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mobile-menu nav a interaction

Use the [implementation guide](../../documentation/fx-07764d5d221e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 179–180; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.mobile-menu nav a`.

- .mobile-menu nav a { display: flex; align-items: center; gap: 14px; padding: 11px 0; border-bottom: 1px solid rgb(255 255 255 / .1); font-family: Manrope, sans-serif; font-size: clamp(28px, 8.4vw, 44px); letter-spacing: -.045em; line-height: 1.1; opacity: 0; transform: translateY(26px); transition: opacity .5s, transform .7s var(--ease); transition-delay: calc(var(--i) * 45ms + 140ms) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-07764d5d221e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

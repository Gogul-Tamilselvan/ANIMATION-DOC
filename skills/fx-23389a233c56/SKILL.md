---
name: fx-23389a233c56
description: "Recreate .hero-card interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero-card interaction

Use the [implementation guide](../../documentation/fx-23389a233c56.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.hero-card`.

- .hero-card { display:block;position:absolute;left:0;top:0;width:clamp(148px,13.4vw,214px);aspect-ratio:.77;transform:translate(calc(var(--i)*64px),calc(var(--i)*28px)) rotate(calc(-5deg + var(--i)*1.5deg));will-change:transform;transform-origin:50% 80%;transition:filter .3s;z-index:calc(3 + var(--i)) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-23389a233c56/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

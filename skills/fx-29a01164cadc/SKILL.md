---
name: fx-29a01164cadc
description: "Recreate experience · setup Pointer from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# experience · setup Pointer

Use the [implementation guide](../../documentation/fx-29a01164cadc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.js) around lines 205–252; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- if (tilted && tilted !== card) { tilted.style.transform = ''; tilted.classList.remove('tilting'); tilted = null; }
- card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
- ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-29a01164cadc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

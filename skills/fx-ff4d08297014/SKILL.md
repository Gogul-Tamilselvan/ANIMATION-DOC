---
name: fx-ff4d08297014
description: "Recreate scroll — original sequence from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# scroll — original sequence

Use the [implementation guide](../../documentation/fx-ff4d08297014.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/scroll.js) around lines 1–48; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Shared scroll primitive.  A section's scroll range → a critically-damped spring value in 0..1. Eases into motion, glides to rest, identical in both directions, no overshoot — the same feel established by the ride, so every chapter moves in one language. ═══════════════════════════════════════════════════════════════

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-ff4d08297014/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

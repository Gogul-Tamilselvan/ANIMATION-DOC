---
name: fx-1dc66a433c07
description: "Recreate Ribbon keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Ribbon keyframe effect

Use the [implementation guide](../../documentation/fx-1dc66a433c07.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 8–8; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes ribbon{to{transform:translateX(-50%)}}
- .logo-track{display:flex;gap:52px;width:max-content;animation:ribbon 45s linear infinite;align-items:center;padding:10px 26px}
- .final-marquee>div{width:max-content;animation:ribbon 60s linear infinite}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-1dc66a433c07/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-815a8621e7de
description: "Recreate Screen Section · Strip from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Screen Section · Strip

Use the [implementation guide](../../documentation/fx-815a8621e7de.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/ScreenSection.tsx) around lines 322–382; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const transform = useTransform(arc, (a) => {
- transform,
- transformOrigin: '50% 50%',
- willChange: 'transform',

Keep the original Framer Motion / Canvas 2D / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-815a8621e7de/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

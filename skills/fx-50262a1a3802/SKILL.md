---
name: fx-50262a1a3802
description: "Recreate Moments Section · sticky from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Moments Section · sticky

Use the [implementation guide](../../documentation/fx-50262a1a3802.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/MomentsSection.tsx) around lines 173–173; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- className="sticky top-0 h-svh w-full overflow-hidden bg-[#f7f0e6]"

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-50262a1a3802/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

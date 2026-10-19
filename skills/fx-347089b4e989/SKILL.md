---
name: fx-347089b4e989
description: "Recreate Gold sheen and hover press button from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Gold sheen and hover press button

Use the [implementation guide](../../documentation/fx-347089b4e989.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/ui/Button.tsx) around lines 11–71; the excerpt alone may depend on its surrounding state.

Trigger: Hover / press / loading / continuous. 

- Primary sheen translates from-100% to100% over900ms; hover lifts2px and press scales.97 with.4s luxury ease. Secondary glass, outline, ghost and underline visual variants.

Keep the original React / Framer Motion / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-347089b4e989/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-85d72383f1ea
description: "Recreate Frame-driven denim drape and moving cloth light from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Frame-driven denim drape and moving cloth light

Use the [implementation guide](../../documentation/fx-85d72383f1ea.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/promo/src/lib/Drape.tsx) around lines 12–97; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. 

- Three weighted sine waves deform waistband/raw hem via8px strip sampling. Pleat gradients and soft-light washes/screen diagonal glint update deterministically each frame.

Keep the original React / Remotion / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-85d72383f1ea/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is procedural canvas frame change verified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

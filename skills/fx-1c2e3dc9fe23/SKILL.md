---
name: fx-1c2e3dc9fe23
description: "Recreate Custom Cursor — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Custom Cursor — original sequence

Use the [implementation guide](../../documentation/fx-1c2e3dc9fe23.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/hero/CustomCursor.tsx) around lines 1–92; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- A glowing blue two-part cursor: a crisp dot that tracks the pointer exactly and a softer ring that trails with an eased lerp. Hovering any interactive element (a, button, [data-cursor="hover"]) enlarges and brightens the ring.  Runs entirely on refs + a single rAF loop (no React state) so it never re-renders. Disabled on touch devices.

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-1c2e3dc9fe23/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

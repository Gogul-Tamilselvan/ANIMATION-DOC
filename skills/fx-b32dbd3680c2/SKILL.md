---
name: fx-b32dbd3680c2
description: "Recreate .navigation-dialog nav button interaction from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .navigation-dialog nav button interaction

Use the [implementation guide](../../documentation/fx-b32dbd3680c2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 9–9; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.navigation-dialog nav button`.

- .navigation-dialog nav button { display:flex;gap:30px;align-items:center;border:0;border-bottom:1px solid #f6f3e827;background:none;padding:14px 0;width:100%;text-align:left;font-family:var(--font-heading);font-size:clamp(45px,7.6vw,110px);font-weight:800;line-height:1.2;transition:color .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b32dbd3680c2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-643ef9e8dfdd
description: "Recreate .hotspot-dot interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hotspot-dot interaction

Use the [implementation guide](../../documentation/fx-643ef9e8dfdd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 347–356; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.hotspot-dot`.

- .hotspot-dot { width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--cream);
  box-shadow: 0 0 0 0 #faf1dfaa;
  animation: pulse 2.2s infinite;
  transition: transform 0.3s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-643ef9e8dfdd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-ec6bb39ecffb
description: "Recreate .hotspot:hover .hotspot-dot,\n.hotspot.is-active .hotspot-dot interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hotspot:hover .hotspot-dot,
.hotspot.is-active .hotspot-dot interaction

Use the [implementation guide](../../documentation/fx-ec6bb39ecffb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 356–361; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.hotspot:hover .hotspot-dot,
.hotspot.is-active .hotspot-dot`.

- .hotspot:hover .hotspot-dot,
.hotspot.is-active .hotspot-dot { transform: scale(1.35);
  background: #fff; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-ec6bb39ecffb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

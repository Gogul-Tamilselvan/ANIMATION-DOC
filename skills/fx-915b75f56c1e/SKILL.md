---
name: fx-915b75f56c1e
description: "Recreate .hotspot-label interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hotspot-label interaction

Use the [implementation guide](../../documentation/fx-915b75f56c1e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 369–389; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.hotspot-label`.

- .hotspot-label { position: absolute;
  left: calc(100% + 6px);
  top: 50%;
  translate: -8px -50%;
  white-space: nowrap;
  padding: 10px 14px;
  border-radius: 10px;
  background: #faf1dff0;
  color: var(--ink);
  font-family: var(--serif);
  font-size: 18px;
  text-align: left;
  box-shadow: 0 14px 40px -12px #4a25125a;
  opacity: 0;
  pointer-events: none;
  transition:
    opacity 0.35s,
    translate 0.45s cubic-bezier(0.2, 0.8, 0.2, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-915b75f56c1e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

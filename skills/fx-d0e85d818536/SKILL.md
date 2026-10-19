---
name: fx-d0e85d818536
description: "Recreate .chip interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .chip interaction

Use the [implementation guide](../../documentation/fx-d0e85d818536.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 1069–1089; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.chip`.

- .chip { display: inline-flex;
  align-items: center;
  gap: 0.55em;
  padding: 9px 16px;
  border: 1px solid rgba(90, 23, 18, 0.3);
  border-radius: 999px;
  background: none;
  color: #581115;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-weight: 400;
  font-size: clamp(11px, 1.5vh, 13px);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: background 0.4s cubic-bezier(0.22, 1, 0.36, 1),
              color 0.4s cubic-bezier(0.22, 1, 0.36, 1),
              border-color 0.4s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d0e85d818536/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

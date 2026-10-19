---
name: fx-74ff064733fb
description: "Recreate .sc-cta-circle interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sc-cta-circle interaction

Use the [implementation guide](../../documentation/fx-74ff064733fb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section4.css) around lines 153–168; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.sc-cta-circle`.

- .sc-cta-circle { width: clamp(44px, 6.4vh, 60px);
  height: clamp(44px, 6.4vh, 60px);
  border-radius: 50%;
  background: #5E120E;
  color: #F2E4CA;
  display: grid;
  place-items: center;
  flex: none;
  box-shadow: 0 10px 24px rgba(64, 12, 8, 0.28);
  transition: background 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-74ff064733fb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

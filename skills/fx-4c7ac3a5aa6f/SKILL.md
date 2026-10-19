---
name: fx-4c7ac3a5aa6f
description: "Recreate .cf-row input,\n.cf-row select,\n.cf-row textarea interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cf-row input,
.cf-row select,
.cf-row textarea interaction

Use the [implementation guide](../../documentation/fx-4c7ac3a5aa6f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/contact.css) around lines 298–314; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.cf-row input,
.cf-row select,
.cf-row textarea`.

- .cf-row input,
.cf-row select,
.cf-row textarea { width: 100%;
  padding: 1.5vh 1.1em;
  background: rgba(255, 252, 245, 0.75);
  border: 1px solid rgba(90, 23, 18, 0.22);
  border-radius: 2px;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(13px, 1.9vh, 17px);
  color: #3E100A;
  transition: border-color 0.45s cubic-bezier(0.22, 1, 0.36, 1),
              background 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  appearance: none; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-4c7ac3a5aa6f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

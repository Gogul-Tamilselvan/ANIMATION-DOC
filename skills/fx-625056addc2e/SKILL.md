---
name: fx-625056addc2e
description: "Recreate .cl-open interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cl-open interaction

Use the [implementation guide](../../documentation/fx-625056addc2e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/contact.css) around lines 515–538; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.cl-open`.

- .cl-open { position: absolute;
  right: 7%;
  bottom: 9%;
  display: inline-flex;
  align-items: center;
  gap: 0.8em;
  padding: 1.3vh 1.4em;
  border-radius: 999px;
  border: 1px solid rgba(90, 23, 18, 0.4);
  background: rgba(250, 246, 236, 0.85);
  color: var(--s2-maroon);
  text-decoration: none;
  font-family: 'Jost', sans-serif;
  font-weight: 400;
  font-size: clamp(9px, 1.35vh, 13px);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: background 0.45s cubic-bezier(0.22, 1, 0.36, 1),
              border-color 0.45s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.45s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-625056addc2e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

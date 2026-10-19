---
name: fx-86fc6f06abae
description: "Recreate .pd-wishbtn interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pd-wishbtn interaction

Use the [implementation guide](../../documentation/fx-86fc6f06abae.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 324–344; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.pd-wishbtn`.

- .pd-wishbtn { display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.8em;
  width: 100%;
  padding: 1.6vh 1.5em;
  background: none;
  border: 1px solid rgba(90, 23, 18, 0.45);
  border-radius: 3px;
  color: #581115;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-weight: 300;
  font-size: clamp(10px, 1.4vh, 13px);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  transition: background 0.45s, border-color 0.45s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-86fc6f06abae/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

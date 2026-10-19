---
name: fx-ab14a2c2a8ba
description: "Recreate nava:not(.nav-contact):after interaction from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# nav>a:not(.nav-contact):after interaction

Use the [implementation guide](../../documentation/fx-ab14a2c2a8ba.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `nav>a:not(.nav-contact):after`.

- nav>a:not(.nav-contact):after { content:'';position:absolute;bottom:7px;left:0;width:0;height:1px;background:var(--blue);transition:width .25s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-ab14a2c2a8ba/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

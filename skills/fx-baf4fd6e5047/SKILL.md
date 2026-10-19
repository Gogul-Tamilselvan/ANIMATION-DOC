---
name: fx-baf4fd6e5047
description: "Recreate Diagonal image train to horizontal focus row from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Diagonal image train to horizontal focus row

Use the [implementation guide](../../documentation/fx-baf4fd6e5047.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/becoming.js) around lines 209–322; the excerpt alone may depend on its surrounding state.

Trigger: Viewport entry / visibility. Target: `#becoming`.

- Image sequence first travels diagonally -178vw/-166vh then a single row sweeps left-to-right across center; cards peak presence at viewport center; burning chains swing over train and handoffs fire shockwaves.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-baf4fd6e5047/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

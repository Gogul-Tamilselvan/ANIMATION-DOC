---
name: fx-a7e2676f0117
description: "Recreate .roll-host:hover .roll-aspan,.roll-host:hover .roll-bspan,.roll-host:focus-visible .roll-aspan,.roll-host:focus-visible .roll-bspan interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .roll-host:hover .roll-a>span,.roll-host:hover .roll-b>span,.roll-host:focus-visible .roll-a>span,.roll-host:focus-visible .roll-b>span interaction

Use the [implementation guide](../../documentation/fx-a7e2676f0117.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 80–81; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.roll-host:hover .roll-a>span,.roll-host:hover .roll-b>span,.roll-host:focus-visible .roll-a>span,.roll-host:focus-visible .roll-b>span`.

- .roll-host:hover .roll-a>span,.roll-host:hover .roll-b>span,.roll-host:focus-visible .roll-a>span,.roll-host:focus-visible .roll-b>span { transform:translateY(-100%) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-a7e2676f0117/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-dbe5f16547eb
description: "Recreate LED tower turn and synchronized screen swap from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# LED tower turn and synchronized screen swap

Use the [implementation guide](../../documentation/fx-dbe5f16547eb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/site/Billboard.jsx) around lines 34–128; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#billboard`.

- Real CSS boxes alternate yaw -40/-62 on hold/turn/settle rhythm; all screens crossfade to a new content set during each turn. Pointer adds up to four degrees; offscreen/tab-hidden pauses.

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-dbe5f16547eb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-8341ea22b7e6
description: "Recreate Studio Title — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Studio Title — original sequence

Use the [implementation guide](../../documentation/fx-8341ea22b7e6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/studio/StudioTitle.tsx) around lines 1–24; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- THE STU — abbreviated on purpose, and left that way.  Centred, and sized off the reference: cap height measures 18.5px on a 749px page, which is 3.6vw — between the section headings and HELLO. It sits in the gap the middle photograph leaves by dropping, so the outer two rise past it on either side.

Keep the original React / Framer Motion / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-8341ea22b7e6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

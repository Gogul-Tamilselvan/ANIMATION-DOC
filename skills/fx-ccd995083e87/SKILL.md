---
name: fx-ccd995083e87
description: "Recreate Connect Card — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Connect Card — original sequence

Use the [implementation guide](../../documentation/fx-ccd995083e87.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/ui/ConnectCard.tsx) around lines 1–154; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- A small note that arrives the moment you start scrolling and leaves once you are past the introduction and it has stopped being the point.  It is an invitation, not a recruitment widget — "available to talk", not "available for hire". That is the whole difference between a personal site and a job board, and it is carried almost entirely by four words.  560px at most, no backdrop, no blur, one shadow doing the job of lifting it a few millimetres off the paper. Dismissible by button or Escape, and it stays dismissed.
- transition={reduced ? { duration: 0 } : { duration: 0.45, ease: ease.paper }}

Keep the original React / Framer Motion / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-ccd995083e87/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-c1eaa7dec05f
description: "Recreate Sound Toggle — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Sound Toggle — original sequence

Use the [implementation guide](../../documentation/fx-c1eaa7dec05f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/hero/SoundToggle.tsx) around lines 1–72; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- A whisper-quiet ambience control. Browsers block autoplay-with-sound, so the ambient bed only starts on this deliberate gesture, fading up gently. The four bars animate while playing (equaliser), settle when muted.

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-c1eaa7dec05f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

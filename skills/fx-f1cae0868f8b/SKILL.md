---
name: fx-f1cae0868f8b
description: "Recreate Keyframes: entrance from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: entrance

Use the [implementation guide](../../documentation/fx-f1cae0868f8b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 56–56; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.intro-active .hero-name, .intro-active .hero-copy>.eyebrow, .intro-active .hero-copy h2, .intro-active .hero-intro, .intro-active .hero-actions`.

- opacity:0
- transform:translateY(19px)
- filter:blur(3px)
- opacity:1
- transform:translateY(0)
- filter:blur(0)
- Exact keyframe stops: from{opacity:0;transform:translateY(19px);filter:blur(3px)}to{opacity:1;transform:translateY(0);filter:blur(0)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f1cae0868f8b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

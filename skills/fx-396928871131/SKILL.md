---
name: fx-396928871131
description: "Recreate Keyframes: gjrs Card Float from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjrs Card Float

Use the [implementation guide](../../documentation/fx-396928871131.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/scheme.css) around lines 108–111; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.js .gjrs.is-in .gjrs__tier[data-rv]`.

- transform: perspective(1000px) rotateX(7deg) rotateY(var(--ry, 0deg)) rotateZ(var(--rot, 0deg)) translateY(var(--ty, 0px))
- transform: perspective(1000px) rotateX(10deg) rotateY(calc(var(--ry, 0deg) * -1)) rotateZ(calc(var(--rot, 0deg) * -1)) translateY(calc(var(--ty, 0px) - 16px))
- Exact keyframe stops: 0%, 100% { transform: perspective(1000px) rotateX(7deg) rotateY(var(--ry, 0deg)) rotateZ(var(--rot, 0deg)) translateY(var(--ty, 0px)); }
  50% { transform: perspective(1000px) rotateX(10deg) rotateY(calc(var(--ry, 0deg) * -1)) rotateZ(calc(var(--rot, 0deg) * -1)) translateY(calc(var(--ty, 0px) - 16px)); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-396928871131/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

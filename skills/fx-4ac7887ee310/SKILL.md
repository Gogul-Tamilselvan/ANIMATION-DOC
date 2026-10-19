---
name: fx-4ac7887ee310
description: "Recreate Keyframes: gjrs Card Dance from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjrs Card Dance

Use the [implementation guide](../../documentation/fx-4ac7887ee310.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/scheme.css) around lines 130–136; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.js .gjrs.is-in .gjrs__tier[data-rv]:hover,
.js .gjrs.is-in .gjrs__tier[data-rv]:focus-within,
.gjrs__tier:hover, .gjrs__tier:focus-within`.

- transform: perspective(1000px) rotateX(9deg) rotateY(var(--ry, 0deg)) rotateZ(calc(var(--rot, 0deg) - 7deg)) translateY(calc(var(--ty, 0px) - 20px)) scale(1.05)
- transform: perspective(1000px) rotateX(4deg) rotateY(calc(var(--ry, 0deg) * -1.4)) rotateZ(calc(var(--rot, 0deg) + 9deg)) translateY(calc(var(--ty, 0px) - 28px)) scale(1.07)
- transform: perspective(1000px) rotateX(13deg) rotateY(calc(var(--ry, 0deg) * 1.2)) rotateZ(calc(var(--rot, 0deg) - 9deg)) translateY(calc(var(--ty, 0px) - 18px)) scale(1.06)
- transform: perspective(1000px) rotateX(5deg) rotateY(calc(var(--ry, 0deg) * -1.2)) rotateZ(calc(var(--rot, 0deg) + 7deg)) translateY(calc(var(--ty, 0px) - 26px)) scale(1.07)
- transform: perspective(1000px) rotateX(9deg) rotateY(var(--ry, 0deg)) rotateZ(calc(var(--rot, 0deg) - 7deg)) translateY(calc(var(--ty, 0px) - 20px)) scale(1.05)
- Exact keyframe stops: 0%   { transform: perspective(1000px) rotateX(9deg) rotateY(var(--ry, 0deg)) rotateZ(calc(var(--rot, 0deg) - 7deg)) translateY(calc(var(--ty, 0px) - 20px)) scale(1.05); }
  25%  { transform: perspective(1000px) rotateX(4deg) rotateY(calc(var(--ry, 0deg) * -1.4)) rotateZ(calc(var(--rot, 0deg) + 9deg)) translateY(calc(var(--ty, 0px) - 28px)) scale(1.07); }
  50%  { transform: perspective(1000px) rotateX(13deg) rotateY(calc(var(--ry, 0deg) * 1.2)) rotateZ(calc(var(--rot, 0deg) - 9deg)) translateY(calc(var(--ty, 0px) - 18px)) scale(1.06); }
  75%  { transform: perspective(1000px) rotateX(5deg) rotateY(calc(var(--ry, 0deg) * -1.2)) rotateZ(calc(var(--rot, 0deg) + 7deg)) translateY(calc(var(--ty, 0px) - 26px)) scale(1.07); }
  100% { transform: perspective(1000px) rotateX(9deg) rotateY(var(--ry, 0deg)) rotateZ(calc(var(--rot, 0deg) - 7deg)) translateY(calc(var(--ty, 0px) - 20px)) scale(1.05); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-4ac7887ee310/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

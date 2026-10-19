---
name: fx-09fc2dc8e6cb
description: "Recreate color abyss: #020b16; color glow: #a7e7ff; color mist: #b7c2cf; animate mouse wheel: mouse wheel 2.4s ease in out infinite; animate dive hint: dive hint 2.4s ease in out infinite; animate veil scan: veil scan 1.6s ease in out infinite; mouse wheel keyframes from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# color abyss: #020b16; color glow: #a7e7ff; color mist: #b7c2cf; animate mouse wheel: mouse wheel 2.4s ease in out infinite; animate dive hint: dive hint 2.4s ease in out infinite; animate veil scan: veil scan 1.6s ease in out infinite; mouse wheel keyframes

Use the [implementation guide](../../documentation/fx-09fc2dc8e6cb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/app/globals.css) around lines 12–37; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `--color-abyss: #020b16;
  --color-glow: #a7e7ff;
  --color-mist: #b7c2cf;

  --animate-mouse-wheel: mouse-wheel 2.4s ease-in-out infinite;
  --animate-dive-hint: dive-hint 2.4s ease-in-out infinite;
  --animate-veil-scan: veil-scan 1.6s ease-in-out infinite;

  @keyframes mouse-wheel`.

- transform: translateY(0);
- opacity: 0;
- opacity: 1;
- transform: translateY(9px);
- opacity: 0;
- transform: translateY(9px);
- opacity: 0;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-09fc2dc8e6cb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

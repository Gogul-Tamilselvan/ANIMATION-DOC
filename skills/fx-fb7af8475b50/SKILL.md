---
name: fx-fb7af8475b50
description: "Recreate Twinkle keyframe effect from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Twinkle keyframe effect

Use the [implementation guide](../../documentation/fx-fb7af8475b50.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 172–172; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes twinkle{0%{transform:scale(0) rotate(0deg);opacity:1}30%{transform:scale(1) rotate(60deg);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(0) rotate(200deg);opacity:0}}
- .spark{position:absolute;left:0;top:0;width:var(--s);height:var(--s);margin:calc(var(--s) / -2) 0 0 calc(var(--s) / -2);background:radial-gradient(circle,#fff 0,#d6f4ff 32%,#d4c4ff 58%,#ffb3e2 80%);clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);animation:twinkle var(--life) cubic-bezier(.2,.7,.3,1) forwards}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-fb7af8475b50/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

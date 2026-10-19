---
name: fx-deb4ce676a30
description: "Recreate Pop keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pop keyframe effect

Use the [implementation guide](../../documentation/fx-deb4ce676a30.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 12–12; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes pop { 0% { transform: scale(.4); opacity: 0 } 70% { transform: scale(1.12); opacity: 1 } 100% { transform: scale(1) } }
- .dp-result.show svg { animation: pop .5s var(--ease) }
- .li-unread { flex-shrink: 0; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 10px; display: grid; place-items: center; background: var(--ch, var(--blue)); color: #fff; font-size: 10px; font-weight: 700; animation: pop .45s var(--ease) }
- .li-tags span { padding: 4px 8px; border-radius: 8px; font-size: 10px; font-weight: 500; background: #e8f2ff; color: #1d6fd8; animation: pop .45s var(--ease) both }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-deb4ce676a30/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

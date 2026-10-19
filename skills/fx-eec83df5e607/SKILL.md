---
name: fx-eec83df5e607
description: "Recreate experience · place Fx from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# experience · place Fx

Use the [implementation guide](../../documentation/fx-eec83df5e607.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.js) around lines 186–191; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- element.style.setProperty('--mx', `${(event.clientX ?? box.left + box.width / 2) - box.left}px`);
- element.style.setProperty('--my', `${(event.clientY ?? box.top + box.height / 2) - box.top}px`);
- element.style.setProperty('--fx-d', `${Math.hypot(box.width, box.height) * 2.2}px`);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-eec83df5e607/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

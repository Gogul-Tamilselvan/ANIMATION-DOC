---
name: fx-f59e23b5b627
description: "Recreate Whispered tracking-and-blur caption windows from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# Whispered tracking-and-blur caption windows

Use the [implementation guide](../../documentation/fx-f59e23b5b627.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/cinematic/timeline.js) around lines 52–60; the excerpt alone may depend on its surrounding state.

Trigger: Prologue scroll progress. 

- tl.fromTo(el, { opacity: 0, letterSpacing: '0.6em', filter: 'blur(7px)' },
- { opacity: 1, letterSpacing: '0.42em', filter: 'blur(0px)', duration: inEnd - inStart, ease: 'sine.out' }, inStart)
- at(el, { opacity: 0, filter: 'blur(6px)' }, outStart, outEnd, 'sine.in')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-f59e23b5b627/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

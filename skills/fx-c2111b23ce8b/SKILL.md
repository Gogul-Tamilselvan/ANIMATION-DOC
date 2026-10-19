---
name: fx-c2111b23ce8b
description: "Recreate Breakpoint-aware details accordion from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Breakpoint-aware details accordion

Use the [implementation guide](../../documentation/fx-c2111b23ce8b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/spollers/spollers.js) around lines 1–191; the excerpt alone may depend on its surrounding state.

Trigger: Summary click / media breakpoint. Target: `[data-anim-spollers]`.

- slideUp,
- slideDown,
- slideToggle,
- spollersBlock.classList.add('--spoller-init')
- spollersBlock.classList.remove('--spoller-init')
- spollerTitle.classList.add('--spoller-active')
- spollerTitle.setAttribute('tabindex', '-1')
- spollerTitle.classList.remove('--spoller-active')
- el.closest('[data-anim-spollers]').classList.contains('--spoller-init')
- : setTimeout(() => {
- spollerTitle.classList.toggle('--spoller-active')
- slideToggle(spollerTitle.nextElementSibling, spollerSpeed)
- spollerTitle.classList.contains('--spoller-active')
- //setTimeout(() => {
- if (spollersBlock.classList.contains('--spoller-init')) {
- spollerClose.classList.remove('--spoller-active')
- slideUp(spollerClose.nextElementSibling, spollerSpeed)
- setTimeout(() => {
- spollerActiveTitle.classList.remove('--spoller-active')
- slideUp(spollerActiveTitle.nextElementSibling, spollerSpeed)
- setTimeout(() => {

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-c2111b23ce8b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

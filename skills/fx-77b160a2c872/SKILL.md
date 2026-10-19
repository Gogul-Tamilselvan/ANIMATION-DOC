---
name: fx-77b160a2c872
description: "Recreate Hash-aware focus-trapped popup state from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hash-aware focus-trapped popup state

Use the [implementation guide](../../documentation/fx-77b160a2c872.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/popup/popup.js) around lines 1–473; the excerpt alone may depend on its surrounding state.

Trigger: Popup link / close button / Escape / hash. Target: `[data-anim-popup]`.

- iframe.setAttribute('allowfullscreen', '')
- iframe.setAttribute('allow', `${autoplay}; encrypted-media`)
- iframe.setAttribute('src', urlVideo)
- .setAttribute(`${this.options.youtubePlaceAttribute}`, '')
- this.targetOpen.element.setAttribute(
- document.documentElement.setAttribute(
- this.targetOpen.element.setAttribute('aria-hidden', 'false')
- setTimeout(() => {
- setTimeout(() => {
- this.previousOpen.element.setAttribute('aria-hidden', 'true')
- setTimeout(() => {

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-77b160a2c872/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original popup has an empty content slot and no opener; a meaningful open/close demonstration requires consuming source markup.

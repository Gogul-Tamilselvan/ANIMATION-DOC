---
name: fx-80ac56da9e76
description: "Recreate Animated searchable custom select controller from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated searchable custom select controller

Use the [implementation guide](../../documentation/fx-80ac56da9e76.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/forms/select/select.js) around lines 1–342; the excerpt alone may depend on its surrounding state.

Trigger: Click/keyboard. Target: `[data-anim-select]`.

- slideUp,
- slideDown,
- slideToggle,
- speed: 150,
- selectItem.classList.add(this.selectClasses.classSelect)
- ? selectItem.classList.add(
- ? selectItem.classList.add(this.selectClasses.classSelectMultiple)
- : selectItem.classList.remove(this.selectClasses.classSelectMultiple)
- ? selectItem.classList.add(this.selectClasses.classSelectCheckBox)
- : selectItem.classList.remove(this.selectClasses.classSelectCheckBox)
- selectItem.classList.toggle(
- if (!options.classList.contains('--slide')) {
- selectItem.classList.remove(this.selectClasses.classSelectOpen)
- slideUp(options, originalSelect.dataset.animSelectSpeed)
- setTimeout(
- if (!options.classList.contains('--slide')) {
- selectItem.classList.toggle(this.selectClasses.classSelectOpen)
- slideToggle(options, originalSelect.dataset.animSelectSpeed)
- selectItem.style.zIndex = selectItem.classList.contains(

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-80ac56da9e76/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original SelectConstructor calls this.getSelectPlaceholder(), but that method is absent from source. Runtime throws before a title/options UI is constructed.

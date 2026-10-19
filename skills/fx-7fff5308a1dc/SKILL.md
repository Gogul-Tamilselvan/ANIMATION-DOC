---
name: fx-7fff5308a1dc
description: "Recreate Hash-linked animated tabs-to-accordion layout from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hash-linked animated tabs-to-accordion layout

Use the [implementation guide](../../documentation/fx-7fff5308a1dc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/tabs/tabs.js) around lines 1–188; the excerpt alone may depend on its surrounding state.

Trigger: Tab click / URL hash / media breakpoint. Target: `[data-anim-tabs]`.

- slideUp,
- slideDown,
- slideToggle,
- tabsBlock.classList.add('--tab-init')
- tabsBlock.setAttribute('data-anim-tabs-index', index)
- tabsMediaItem.classList.add('--tab-spoller')
- tabsMediaItem.classList.remove('--tab-spoller')
- tabsActiveTitle ? tabsActiveTitle.classList.remove('--tab-active') : null
- tabsTitles[index].setAttribute('data-anim-tabs-title', '')
- tabsContentItem.setAttribute('data-anim-tabs-item', '')
- tabsTitles[index].classList.add('--tab-active')
- !tabsTitles[index].classList.contains('--tab-active')
- if (tabsTitles[index].classList.contains('--tab-active')) {
- slideDown(tabsContentItem, tabsBlockAnimate)
- slideUp(tabsContentItem, tabsBlockAnimate)
- !tabTitle.classList.contains('--tab-active') &&
- ? tabActiveTitle[0].classList.remove('--tab-active')
- tabTitle.classList.add('--tab-active')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-7fff5308a1dc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

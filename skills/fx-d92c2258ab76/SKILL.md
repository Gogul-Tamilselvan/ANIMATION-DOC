---
name: fx-d92c2258ab76
description: "Recreate fullpage · fullpage from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# fullpage · fullpage

Use the [implementation guide](../../documentation/fx-d92c2258ab76.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/fullpage/fullpage.js) around lines 1–701; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `[data-anim-fullpage]`.

- // Remove animation class
- section.style.transform = 'translate3D(0,0,0)'
- section.style.transform = 'translate3D(0,-100%,0)'
- section.style.transform = 'translate3D(0,100%,0)'
- section.style.transform = 'translate3D(0,0,0)'
- section.style.transform = 'translate3D(0,-100%,0)'
- section.style.opacity = '1'
- section.style.opacity = '0'
- section.style.opacity = ''
- section.style.transform = ''
- // End of animation
- transitionEnd: this.transitionend.bind(this),
- const arrayChildren = Array.from(this.bulletsWrapper.children)
- transitionend() {
- let delaySection
- delaySection = this.activeSection.dataset.animFullpageDirectionUp
- delaySection = this.activeSection.dataset.animFullpageDirectionDown
- this.events.transitionEnd()
- }, delaySection)

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-d92c2258ab76/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

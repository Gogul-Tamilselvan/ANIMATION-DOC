---
name: fx-7787b45bc9a8
description: "Recreate main · go To from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · go To

Use the [implementation guide](../../documentation/fx-7787b45bc9a8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 417–475; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- gsap.set(nxt, { xPercent: 0, opacity: 1 });
- gsap.set(veils[n], { opacity: 0 });
- contents[c].style.setProperty('--exit-x', (-34 * dir) + 'px');
- gsap.set(nxt, { xPercent: 0, opacity: 0 });
- .to(nxt, { opacity: 1, duration: 0.8, ease: 'sine.inOut' })
- gsap.set(nxt, { xPercent: 100 * dir, opacity: 1 });
- gsap.set(veils[n], { opacity: 0.35 });
- gsap.timeline({ defaults: { ease: 'luxIO' }, onComplete: finish })
- .to(cur, { xPercent: -28 * dir, duration: TRANS }, 0)
- .to(imgs[c], { xPercent: 9 * dir, duration: TRANS }, 0)
- .to(veils[c], { opacity: 0.6, duration: TRANS * 0.7 }, 0)
- .to(nxt, { xPercent: 0, duration: TRANS }, 0.02)
- .to(imgs[n], { xPercent: 0, duration: TRANS + 0.22 }, 0.02)
- .to(veils[n], { opacity: 0, duration: TRANS }, 0.2)
- .to(imgs[n], { scale: 1, duration: 1.5, ease: 'power2.out' }, TRANS * 0.5)

Keep the original GSAP / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-7787b45bc9a8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

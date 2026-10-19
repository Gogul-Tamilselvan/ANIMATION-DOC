---
name: fx-ec8cb8112ba9
description: "Recreate shop · add Now from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# shop · add Now

Use the [implementation guide](../../documentation/fx-ec8cb8112ba9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/shop.js) around lines 618–644; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- var rel = S.inSub(pr.cat, pr.sub).filter(function (x) { return x.id !== pr.id; });
- if (rel.length < 4) rel = rel.concat(S.inCat(pr.cat).filter(function (x) { return x.id !== pr.id && rel.indexOf(x) < 0; }));
- gsap.fromTo('.p-gal', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'luxIO', delay: 0.15 });
- gsap.fromTo($$('.p-info > *'), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: 'luxOut', stagger: 0.07, delay: 0.4 });

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-ec8cb8112ba9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

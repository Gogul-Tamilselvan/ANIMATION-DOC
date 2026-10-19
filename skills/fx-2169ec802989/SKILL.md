---
name: fx-2169ec802989
description: "Recreate .swiper slide, .swiper wrapper visual treatment from Minimalistic-main using the preserved source implementation. Use when this exact effect is requested."
---

# .swiper slide, .swiper wrapper visual treatment

Use the [implementation guide](../../documentation/fx-2169ec802989.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Minimalistic-main/src/components/layout/slider/slider.scss) around lines 30–34; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.swiper-slide,
	.swiper-wrapper`.

- transform: translate3d(0px, 0, 0);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-2169ec802989/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Both original Swiper instances initialize; source cover image requests fail. 404 http://127.0.0.1:4173/p/Minimalistic-main/p/Minimalistic-main/p/Minimalistic-main/assets/img/cover.jpg; 404 http://127.0.0.1:4173/p/Minimalistic-main/p/Minimalistic-main/p/Minimalistic-main/assets/img/cover.avif; 404 http://127.0.0.1:4173/p/Minimalistic-main/p/Minimalistic-main/assets/img/cover.avif; 404 http://127.0.0.1:4173/p/Minimalistic-main/p/Minimalistic-main/assets/img/cover.jpg; 404 http://127.0.0.1:4173/p/Minimalistic-main/p/Minimalistic-main/assets/img/cover.webp

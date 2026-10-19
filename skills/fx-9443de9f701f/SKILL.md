---
name: fx-9443de9f701f
description: "Recreate .swiper slide, .swiper wrapper visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# .swiper slide, .swiper wrapper visual treatment

Use the [implementation guide](../../documentation/fx-9443de9f701f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/slider/slider.scss) around lines 30–34; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.swiper-slide,
	.swiper-wrapper`.

- transform: translate3d(0px, 0, 0);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9443de9f701f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Both original Swiper instances initialize; source cover image requests fail. 404 http://127.0.0.1:4173/p/jagadeeswar-reddy-kannam-main/p/jagadeeswar-reddy-kannam-main/p/jagadeeswar-reddy-kannam-main/assets/img/cover.avif; 404 http://127.0.0.1:4173/p/jagadeeswar-reddy-kannam-main/p/jagadeeswar-reddy-kannam-main/p/jagadeeswar-reddy-kannam-main/assets/img/cover.jpg; 404 http://127.0.0.1:4173/p/jagadeeswar-reddy-kannam-main/p/jagadeeswar-reddy-kannam-main/assets/img/cover.avif; 404 http://127.0.0.1:4173/p/jagadeeswar-reddy-kannam-main/p/jagadeeswar-reddy-kannam-main/assets/img/cover.jpg; 404 http://127.0.0.1:4173/p/jagadeeswar-reddy-kannam-main/p/jagadeeswar-reddy-kannam-main/assets/img/cover.webp

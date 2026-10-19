---
name: fx-ad53f6837799
description: "Recreate Pinned film-strip directional clip transitions from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pinned film-strip directional clip transitions

Use the [implementation guide](../../documentation/fx-ad53f6837799.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 1443–1533; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `#story`.

- A paused GSAP film strip uses per-scene direction-specific clipPaths, zoom 1.16→1 and photographed subject focus/anchor sweeps. Prior frames zoom toward 1.07 and dim during handoff.
- const CLIP = {
- tl.fromTo(f.el, { clipPath: CLIP[enter][0] }, { clipPath: CLIP[enter][1], duration: 1, ease: 'power2.inOut' }, s)
- .fromTo(f.plate.s, { zoom: 1.16 }, { zoom: 1, duration: 1.3, ease: 'power2.out' }, s);
- if (sc) tl.fromTo(f.plate.s, { focus: sc.f[0], anchor: sc.a[0] }, { focus: sc.f[1], anchor: sc.a[1], duration: SEG + 0.4, ease: 'none' }, s);
- tl.to(prev.plate.s, { zoom: 1.07, duration: 1, ease: 'power2.in' }, s);
- if (dim) tl.to(dim, { opacity: 0.5, duration: 1, ease: 'power2.in' }, s);
- const ASK_AT = startOf(FRAMES.length - 1) + 0.8;
- tl.to({}, { duration: 0.01 }, startOf(FRAMES.length - 1) + SEG);
- gsap.to(cueEl, { autoAlpha: 0, duration: 0.4, overwrite: true });
- if (state.unlocked) gsap.to(cueEl, { autoAlpha: 1, duration: 0.6, overwrite: true });
- gsap.to(afterEl, { autoAlpha: 0, duration: D(0.4), overwrite: true });
- pin: true, scrub: RM ? true : 1, animation: tl, invalidateOnRefresh: true,

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-ad53f6837799/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

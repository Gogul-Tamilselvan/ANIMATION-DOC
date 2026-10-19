---
name: fx-0863e2cfc3c8
description: "Recreate lenis — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# lenis — original sequence

Use the [implementation guide](../../documentation/fx-0863e2cfc3c8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/lib/lenis.ts) around lines 1–49; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Distance the header occupies, plus breathing room below it.  Read from the --nav-offset custom property so the smooth-scrolled path and  the CSS scroll-margin-top path can never disagree. Deliberately NOT measured  from the live header box: the nav hides on scroll-down, so a measurement  taken mid-click would be short and the section would land under it.
- if (toTop) lenis.scrollTo(0, { duration: 1.1 });
- else lenis.scrollTo(target as HTMLElement, { offset: -headerOffset(), duration: 1.1 });

Keep the original Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-0863e2cfc3c8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

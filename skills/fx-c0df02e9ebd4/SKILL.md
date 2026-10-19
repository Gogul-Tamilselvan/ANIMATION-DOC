---
name: fx-c0df02e9ebd4
description: "Recreate Butterfly flight, landing and startle from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Butterfly flight, landing and startle

Use the [implementation guide](../../documentation/fx-c0df02e9ebd4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 1332–1389; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#bf`.

- A 5.6s sine.inOut parameter drives a butterfly into the mapped daisy, then landing/rest wing animation and pointer startle behavior update each frame.
- const BF = { el: $('#bf'), mode: 'idle', u: 0, x: -200, y: -200, a: 0, sc: 1, startle: 0 };
- const DAISY = { x: .468, y: .592 };
- gsap.to(BF.el, { opacity: 1, duration: 0.4 });
- gsap.fromTo(BF, { u: 0 }, { u: 1, duration: RM ? 1.6 : 5.6, ease: 'sine.inOut', onComplete: landBF });
- const T = daisyPoint();

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-c0df02e9ebd4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

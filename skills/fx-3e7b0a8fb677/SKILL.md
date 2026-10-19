---
name: fx-3e7b0a8fb677
description: "Recreate Igniting archive selection and scene transition from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Igniting archive selection and scene transition

Use the [implementation guide](../../documentation/fx-3e7b0a8fb677.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/gallery.js) around lines 240–323; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#gallery`.

- Three duplicated columns drift24px/s up,20 down,28 up; hover eases speed down. Chosen card ignites and wall speedTarget.1, seam grows scaleX1/.55s then opaque veil scaleY1/.6s, destination jump hidden beneath veil and .9s fade opens it.
- { scale: 1.06, duration: 0.75, ease: "power2.out", overwrite: "auto" });
- if (g) g.to(wipe, { opacity: 0, duration: 0.9, ease: "power2.inOut",
- g.fromTo(seam, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.55, ease: "power3.in" });
- g.fromTo(veil, { scaleY: 0 }, { scaleY: 1, duration: 0.6, delay: 0.4, ease: "power2.inOut", onComplete: done });
- g.to(seam, { opacity: 0, duration: 0.4, delay: 0.55 });

Keep the original React / GSAP / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-3e7b0a8fb677/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

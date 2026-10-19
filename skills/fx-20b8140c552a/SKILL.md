---
name: fx-20b8140c552a
description: "Recreate interactions — original sequence from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# interactions — original sequence

Use the [implementation guide](../../documentation/fx-20b8140c552a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/interactions.js) around lines 1–233; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.hero, .hero-image, .header, [data-reveal], .button, .round-link, [data-tilt], .service-list details, .service-detail, .desktop-nav a, .mobile-nav a, .click-ripple`.

- Original authored interactions motion and interactions. Inspect the attached complete source, local imports and styles together.
- state.animation = details.animate([{ height: startHeight + 'px' }, { height: endHeight + 'px' }], { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' });

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-20b8140c552a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

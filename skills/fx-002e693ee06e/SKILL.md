---
name: fx-002e693ee06e
description: "Recreate Header — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Header — original sequence

Use the [implementation guide](../../documentation/fx-002e693ee06e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/components/layout/Header.tsx) around lines 1–278; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-hdr], [data-hdr=, [data-section]`.

- the opening animation has locked the logo into place (3500 ms)
- const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
- beat(tl, el.querySelector('[data-hdr="nav"]'), { at: [250, 700], dir: 'fade' })
- beat(tl, el.querySelectorAll('[data-hdr="nav"] a'), { at: [250, 700], dir: 'bottom', amount: 0.25, stagger: 0.05 })
- beat(tl, el.querySelector('[data-hdr="nav-pill"]'), { at: [250, 700], dir: 'fade' })
- beat(tl, el.querySelectorAll('[data-hdr="control"]'), { at: [350, 800], dir: 'right', amount: 0.5, stagger: 0.06 })
- beat(tl, el.querySelector('[data-hdr="cta"]'), { at: [450, 850], dir: 'right', amount: 0.6 })
- gsap.to(ind, { x: lr.left - nr.left, width: lr.width, duration: reduced ? 0 : 0.55, ease: EASE.cine, overwrite: true })

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-002e693ee06e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

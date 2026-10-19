---
name: fx-8c172b4ae7d8
description: "Recreate Studio Section — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Studio Section — original sequence

Use the [implementation guide](../../documentation/fx-8c172b4ae7d8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/studio/StudioSection.tsx) around lines 1–99; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- PAGE 04 — THE STU The quiet after the black sheet: warm paper, three photographs, and a hand writing under each. The contrast with the section above is the point — big, black and moving, into white, still and personal.  Composition is measured off the reference. The three cards are staggered vertically and the middle one drops furthest, which is what opens the gap the title sits in: the outer two rise past it on either side. That is why the row carries a negative top margin on desktop and none on a phone, where the cards stack and there is no gap to sit in.  The imperfection is controlled, not random. Every angle, drop, shadow weight and slant of handwriting is a value in `site.studio.items` — a hand, not a seed. Randomness reads as a bug; a decision reads as a person.
- transition: reduced ? { duration: 0 } : { duration: 0.9, ease: ease.paper },
- ? { duration: 0 }
- : { duration: 1.05, delay: 0.28 + i * 0.16, ease: ease.paper },

Keep the original React / Framer Motion / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-8c172b4ae7d8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

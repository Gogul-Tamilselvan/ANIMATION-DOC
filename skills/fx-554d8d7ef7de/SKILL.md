---
name: fx-554d8d7ef7de
description: "Recreate mission modal · Mission Modal from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# mission modal · Mission Modal

Use the [implementation guide](../../documentation/fx-554d8d7ef7de.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/mission-modal.tsx) around lines 22–118; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- initial={{ opacity: 0 }}
- animate={{ opacity: 1 }}
- exit={{ opacity: 0 }}
- transition={{ duration: reducedMotion ? 0 : 0.3 }}
- className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-abyss shadow-[0_0_80px_rgba(79,195,255,0.18)]"
- initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96, y: reducedMotion ? 0 : 16 }}
- animate={{ opacity: 1, scale: 1, y: 0 }}
- exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.97, y: reducedMotion ? 0 : 8 }}
- transition={{ duration: reducedMotion ? 0 : 0.4, ease: PANEL_EASE }}
- className="absolute top-3 right-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-abyss/70 text-white backdrop-blur-md transition-colors duration-300 hover:border-primary/60 hover:text-glow"

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-554d8d7ef7de/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

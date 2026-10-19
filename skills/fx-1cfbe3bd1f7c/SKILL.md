---
name: fx-1cfbe3bd1f7c
description: "Recreate Lightbox · Lightbox from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Lightbox · Lightbox

Use the [implementation guide](../../documentation/fx-1cfbe3bd1f7c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/studio/Lightbox.tsx) around lines 27–103; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- initial={{ opacity: 0 }}
- animate={{ opacity: 1 }}
- exit={{ opacity: 0 }}
- transition={reduced ? { duration: 0 } : { duration: 0.4, ease: ease.soft }}
- initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
- animate={{ opacity: 1, scale: 1, y: 0 }}
- exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: 6 }}
- transition={reduced ? { duration: 0 } : { duration: 0.5, ease: ease.paper }}
- className="on-noir absolute right-[4vw] top-[4vw] flex h-10 w-10 items-center justify-center text-white/70 transition-colors duration-200 hover:text-white"
- <path d="M1 1 L13 13 M13 1 L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />

Keep the original Framer Motion / WebGL / Three.js / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-1cfbe3bd1f7c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

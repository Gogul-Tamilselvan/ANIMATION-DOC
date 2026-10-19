---
name: fx-e21320f589d1
description: "Recreate Connect Card · Connect Card from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Connect Card · Connect Card

Use the [implementation guide](../../documentation/fx-e21320f589d1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/ui/ConnectCard.tsx) around lines 22–115; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const rest = { opacity: 0, y: 14, scale: 0.98, x: '-50%' }
- const shown = { opacity: 1, y: 0, scale: 1, x: '-50%' }
- transition={reduced ? { duration: 0 } : { duration: 0.45, ease: ease.paper }}
- className="group/cta eyebrow flex shrink-0 items-center gap-[0.55em] rounded-full bg-white px-[1.05rem] py-[0.62rem] text-ink transition-colors duration-300 hover:bg-paper"
- <span className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:-translate-x-[1px]">
- className="absolute right-[0.45rem] top-[0.35rem] flex h-6 w-6 items-center justify-center text-white/55 transition-colors duration-200 hover:text-white"
- <path d="M1 1 L8 8 M8 1 L1 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />

Keep the original Framer Motion / requestAnimationFrame / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-e21320f589d1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.

---
name: fx-4b2b857ddf81
description: "Recreate site header · Site Header from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# site header · Site Header

Use the [implementation guide](../../documentation/fx-4b2b857ddf81.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/layout/site-header.tsx) around lines 26–243; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.fromTo(
- { autoAlpha: 0, y: -16, filter: "blur(8px)" },
- filter: "blur(0px)",
- // Transform must be cleared too: a transformed (or filtered) header
- clearProps: "filter,transform",
- duration: 1,
- delay: HEADER_ENTRANCE_DELAY,
- ease: EASE.out,
- "fixed inset-x-0 top-0 z-40 border-b opacity-0 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
- ? "border-white/[0.06] bg-abyss/60 shadow-[0_8px_32px_rgba(2,11,22,0.45)] backdrop-blur-xl"
- <span className="relative flex size-10 items-center justify-center overflow-hidden rounded-full border border-primary/25 bg-black shadow-[0_0_18px_rgba(79,195,255,0.22)] transition-[box-shadow,transform] duration-500 group-hover:scale-[1.04] group-hover:shadow-[0_0_30px_rgba(79,195,255,0.5)]">
- className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition-colors duration-300 hover:border-primary/50 lg:hidden"
- {/* Portaled to <body>: the header animates transform/filter during its
- initial={{ opacity: 0 }}
- animate={{ opacity: 1 }}
- exit={{ opacity: 0 }}
- transition={{ duration: menuReducedMotion ? 0 : 0.25 }}
- initial={{ opacity: 0, y: menuReducedMotion ? 0 : 20 }}
- animate={{ opacity: 1, y: 0 }}
- exit={{ opacity: 0, y: menuReducedMotion ? 0 : 12 }}
- transition={{ duration: menuReducedMotion ? 0 : 0.35, ease: MENU_EASE }}
- className="absolute top-4 right-5 flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors duration-300 hover:border-primary/50"
- className="font-heading rounded-lg py-3 text-4xl font-semibold tracking-[-0.02em] text-white transition-colors duration-300 hover:text-glow"
- initial={{ opacity: 0, y: menuReducedMotion ? 0 : 14 }}
- animate={{ opacity: 1, y: 0 }}
- transition={{
- duration: menuReducedMotion ? 0 : 0.4,
- delay: menuReducedMotion ? 0 : 0.06 * index,
- ease: MENU_EASE,

Keep the original GSAP / Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-4b2b857ddf81/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
